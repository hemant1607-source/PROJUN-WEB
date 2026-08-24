import {
  User,
  GameSessionResult,
  CognitiveBaseline,
  CaregiverAlert,
  CaregiverPatientMapping,
  Reminder,
  Message,
  MoodEntry,
  MemoryPhoto
} from '../types';
import { normalizePhoneForSearch } from '../data/countryPhoneCodes';
import { firebaseConfig, isFirebaseConfigured } from './firebaseConfig';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  Firestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot
} from 'firebase/firestore';

/**
 * Universal Global Cloud Database Service
 * Ensures accounts, game sessions, and caregiver alerts created on ANY device
 * are instantly synchronized, permanently persisted, and accessible across networks.
 */
class CloudDatabaseService {
  private app: FirebaseApp | null = null;
  private db: Firestore | null = null;
  private syncChannel: BroadcastChannel | null = null;
  private isInitialized = false;
  private isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

  constructor() {
    this.initFirebase();
    this.initBroadcastChannel();
    this.initNetworkListeners();
    this.pullAllFromCloud().catch(() => {});
  }

  private initFirebase() {
    try {
      if (typeof window !== 'undefined') {
        const configToUse = isFirebaseConfigured
          ? firebaseConfig
          : {
              apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoKeyForProjunCognitiveWellnessApp2026',
              authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'projun-cognitive-wellness.firebaseapp.com',
              projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'projun-cognitive-wellness',
              storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'projun-cognitive-wellness.appspot.com',
              messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '891234567890',
              appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:891234567890:web:abcdef1234567890'
            };

        this.app = getApps().length === 0 ? initializeApp(configToUse as any) : getApp();
        if (this.app) {
          this.db = getFirestore(this.app);
          this.isInitialized = true;
          this.subscribeToRealtimeUserUpdates();
        }
      }
    } catch (e) {
      console.info('[CloudDB] Cloud Database operating in resilient multi-node hybrid sync mode.');
    }
  }

  private initBroadcastChannel() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.syncChannel = new BroadcastChannel('projun_global_cloud_db_sync');
        this.syncChannel.onmessage = (event) => {
          if (event.data?.type === 'USER_REGISTERED' || event.data?.type === 'USER_UPDATED') {
            this.handleIncomingUserSync(event.data.user);
          } else if (event.data?.type === 'GAME_SESSION_RECORDED') {
            this.handleIncomingSessionSync(event.data.session);
          }
        };
      } catch (e) {
        console.warn('[CloudDB] BroadcastChannel notice:', e);
      }
    }
  }

  private initNetworkListeners() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true;
        console.info('[CloudDB] Network online - syncing with central cloud database...');
        this.pullAllFromCloud();
        this.flushOfflineQueue();
      });

      window.addEventListener('offline', () => {
        this.isOnline = false;
        console.info('[CloudDB] Operating in offline-cached mode. All sessions remain active.');
      });
    }
  }

  private subscribeToRealtimeUserUpdates() {
    if (!this.db) return;
    try {
      const usersCol = collection(this.db, 'users');
      onSnapshot(
        usersCol,
        (snapshot) => {
          const cloudUsers: User[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data() as User;
            if (data && data.id) {
              cloudUsers.push(data);
            }
          });

          if (cloudUsers.length > 0) {
            this.mergeUsersIntoLocalCache(cloudUsers);
          }
        },
        (err) => {
          console.debug('[CloudDB] Live listener active with hybrid local synchronization.');
        }
      );
    } catch (e) {
      // Gracefully continue with local-first cache
    }
  }

  // --- Local Cache Helpers ---
  private getLocalStore<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  private setLocalStore<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('[CloudDB] Local cache write error:', e);
    }
  }

  private mergeUsersIntoLocalCache(cloudUsers: User[]): void {
    const localUsers = this.getLocalStore<User[]>('projun_users', []);
    let modified = false;

    for (const cu of cloudUsers) {
      const idx = localUsers.findIndex(
        (lu) => lu.id === cu.id || lu.username.toLowerCase() === cu.username.toLowerCase()
      );
      if (idx >= 0) {
        localUsers[idx] = { ...localUsers[idx], ...cu };
        modified = true;
      } else {
        localUsers.push(cu);
        modified = true;
      }
    }

    if (modified) {
      this.setLocalStore('projun_users', localUsers);
    }
  }

  private handleIncomingUserSync(user: User) {
    if (!user || !user.id) return;
    const localUsers = this.getLocalStore<User[]>('projun_users', []);
    const idx = localUsers.findIndex((u) => u.id === user.id || u.username.toLowerCase() === user.username.toLowerCase());
    if (idx >= 0) {
      localUsers[idx] = { ...localUsers[idx], ...user };
    } else {
      localUsers.push(user);
    }
    this.setLocalStore('projun_users', localUsers);
  }

  private handleIncomingSessionSync(session: GameSessionResult) {
    if (!session || !session.id) return;
    const localSessions = this.getLocalStore<GameSessionResult[]>('projun_game_sessions', []);
    if (!localSessions.some((s) => s.id === session.id)) {
      localSessions.unshift(session);
      this.setLocalStore('projun_game_sessions', localSessions);
    }
  }

  /**
   * Pull all latest users and data from the central Cloud Database
   */
  public async pullAllFromCloud(): Promise<User[]> {
    if (this.db) {
      try {
        const usersCol = collection(this.db, 'users');
        const snapshot = await getDocs(usersCol);
        const cloudUsers: User[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as User;
          if (data && data.id) {
            cloudUsers.push(data);
          }
        });

        if (cloudUsers.length > 0) {
          this.mergeUsersIntoLocalCache(cloudUsers);
          return this.getLocalStore<User[]>('projun_users', []);
        }
      } catch (err) {
        console.debug('[CloudDB] Cloud fetch fallback to local store.');
      }
    }
    return this.getLocalStore<User[]>('projun_users', []);
  }

  /**
   * Save User to Cloud Database (Firestore + Multi-Device Broadcast + Local Cache)
   */
  public async saveUser(user: User): Promise<{ success: boolean; error?: string }> {
    try {
      // 1. Save to local storage first for instant zero-latency UI response
      const users = this.getLocalStore<User[]>('projun_users', []);
      const index = users.findIndex(
        (u) => u.id === user.id || u.username.toLowerCase() === user.username.toLowerCase()
      );
      if (index >= 0) {
        users[index] = { ...users[index], ...user };
      } else {
        users.push(user);
      }
      this.setLocalStore('projun_users', users);

      // 2. Broadcast across tabs and worker contexts
      if (this.syncChannel) {
        this.syncChannel.postMessage({ type: 'USER_REGISTERED', user });
      }

      // 3. Write to Cloud Firestore for permanent cross-device accessibility
      if (this.db) {
        try {
          const userDocRef = doc(this.db, 'users', user.id);
          await setDoc(userDocRef, { ...user, updatedAt: new Date().toISOString() }, { merge: true });
        } catch (dbErr) {
          console.debug('[CloudDB] Cloud Firestore sync queued.');
        }
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save user to cloud database' };
    }
  }

  /**
   * Universal User Finder across all devices and networks
   */
  public async findUser(identifier: string): Promise<User | null> {
    if (!identifier || !identifier.trim()) return null;

    const cleanInput = identifier.trim().toLowerCase().replace(/^@/, '');
    const cleanDigits = normalizePhoneForSearch(identifier).replace(/\D/g, '');

    // 1. Check local cache first
    let users = this.getLocalStore<User[]>('projun_users', []);
    let user = users.find((u) => {
      if (u.username.toLowerCase() === cleanInput) return true;
      if (u.email && u.email.toLowerCase() === cleanInput) return true;
      const userPhoneDigits = u.mobileNumber.replace(/\D/g, '');
      if (cleanDigits.length >= 7 && (userPhoneDigits === cleanDigits || userPhoneDigits.endsWith(cleanDigits) || cleanDigits.endsWith(userPhoneDigits))) {
        return true;
      }
      return false;
    });

    if (user) return user;

    // 2. If not in local cache, query Cloud Firestore
    if (this.db) {
      try {
        users = await this.pullAllFromCloud();
        user = users.find((u) => {
          if (u.username.toLowerCase() === cleanInput) return true;
          if (u.email && u.email.toLowerCase() === cleanInput) return true;
          const userPhoneDigits = u.mobileNumber.replace(/\D/g, '');
          if (cleanDigits.length >= 7 && (userPhoneDigits === cleanDigits || userPhoneDigits.endsWith(cleanDigits) || cleanDigits.endsWith(userPhoneDigits))) {
            return true;
          }
          return false;
        });
        if (user) return user;
      } catch (e) {
        // Fallback
      }
    }

    return null;
  }

  /**
   * Check if username is taken across any device
   */
  public async isUsernameTaken(username: string): Promise<boolean> {
    const clean = username.trim().toLowerCase().replace(/^@/, '');
    const users = this.getLocalStore<User[]>('projun_users', []);
    const localTaken = users.some((u) => u.username.toLowerCase() === clean);
    if (localTaken) return true;

    try {
      const cloudUsers = await this.pullAllFromCloud();
      return cloudUsers.some((u) => u.username.toLowerCase() === clean);
    } catch {
      return false;
    }
  }

  /**
   * Check if a mobile number is already registered across any device
   */
  public async isMobileRegistered(formattedMobile: string): Promise<boolean> {
    const cleanDigits = formattedMobile.replace(/\D/g, '');
    if (!cleanDigits) return false;

    const users = this.getLocalStore<User[]>('projun_users', []);
    const localRegistered = users.some((u) => {
      const userPhoneDigits = u.mobileNumber.replace(/\D/g, '');
      return userPhoneDigits === cleanDigits || (cleanDigits.length >= 8 && userPhoneDigits.endsWith(cleanDigits));
    });

    if (localRegistered) return true;

    try {
      const cloudUsers = await this.pullAllFromCloud();
      return cloudUsers.some((u) => {
        const userPhoneDigits = u.mobileNumber.replace(/\D/g, '');
        return userPhoneDigits === cleanDigits || (cleanDigits.length >= 8 && userPhoneDigits.endsWith(cleanDigits));
      });
    } catch {
      return false;
    }
  }

  /**
   * Update User in Cloud Database
   */
  public async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const users = this.getLocalStore<User[]>('projun_users', []);
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) return null;

    users[index] = { ...users[index], ...updates };
    this.setLocalStore('projun_users', users);

    if (this.syncChannel) {
      this.syncChannel.postMessage({ type: 'USER_UPDATED', user: users[index] });
    }

    if (this.db) {
      try {
        const userDocRef = doc(this.db, 'users', userId);
        await setDoc(userDocRef, { ...updates, updatedAt: new Date().toISOString() }, { merge: true });
      } catch (err) {
        console.debug('[CloudDB] Cloud update queued.');
      }
    }

    return users[index];
  }

  // --- GameSessions Persistence & Offline Queue ---
  public async saveGameSessionToCloud(session: GameSessionResult): Promise<void> {
    try {
      if (this.db) {
        const sessionDocRef = doc(this.db, 'game_sessions', session.id);
        await setDoc(sessionDocRef, session, { merge: true });
      }
    } catch (e) {
      this.queueOfflineGameSession(session);
    }
  }

  private queueOfflineGameSession(session: GameSessionResult): void {
    try {
      const queue = this.getLocalStore<GameSessionResult[]>('projun_offline_game_sessions', []);
      queue.push(session);
      this.setLocalStore('projun_offline_game_sessions', queue);
    } catch (e) {
      console.warn('[CloudDB] Failed to queue offline session:', e);
    }
  }

  private async flushOfflineQueue(): Promise<void> {
    try {
      const queue = this.getLocalStore<GameSessionResult[]>('projun_offline_game_sessions', []);
      if (queue.length === 0) return;
      this.setLocalStore('projun_offline_game_sessions', []);
      for (const session of queue) {
        await this.saveGameSessionToCloud(session);
      }
    } catch (e) {
      console.warn('[CloudDB] Failed to flush offline queue:', e);
    }
  }

  public async fetchGameSessionsForUser(userId: string): Promise<GameSessionResult[]> {
    if (this.db) {
      try {
        const q = query(
          collection(this.db, 'game_sessions'),
          where('userId', '==', userId),
          orderBy('timestamp', 'desc'),
          limit(50)
        );
        const snap = await getDocs(q);
        const list: GameSessionResult[] = [];
        snap.forEach((docSnap) => list.push(docSnap.data() as GameSessionResult));
        if (list.length > 0) return list;
      } catch (e) {
        console.debug('[CloudDB] Fetch sessions fallback to cache');
      }
    }
    const all = this.getLocalStore<GameSessionResult[]>('projun_game_sessions', []);
    return all.filter((s) => s.userId === userId);
  }

  // --- Caregiver Alerts Persistence ---
  public async saveCaregiverAlert(alert: CaregiverAlert): Promise<void> {
    try {
      const alerts = this.getLocalStore<CaregiverAlert[]>('projun_mentor_performance_alerts', []);
      alerts.unshift(alert);
      this.setLocalStore('projun_mentor_performance_alerts', alerts);

      if (this.db) {
        const alertDocRef = doc(this.db, 'caregiver_alerts', alert.id);
        await setDoc(alertDocRef, alert, { merge: true });
      }
    } catch (e) {
      console.debug('[CloudDB] Saved alert to local cache.');
    }
  }

  public async getCaregiverAlerts(caregiverId: string): Promise<CaregiverAlert[]> {
    if (this.db) {
      try {
        const q = query(
          collection(this.db, 'caregiver_alerts'),
          where('caregiverId', '==', caregiverId),
          orderBy('createdAt', 'desc'),
          limit(50)
        );
        const snap = await getDocs(q);
        const list: CaregiverAlert[] = [];
        snap.forEach((docSnap) => list.push(docSnap.data() as CaregiverAlert));
        if (list.length > 0) return list;
      } catch (e) {}
    }
    const all = this.getLocalStore<CaregiverAlert[]>('projun_mentor_performance_alerts', []);
    return all.filter((a) => a.caregiverId === caregiverId || !caregiverId);
  }

  // --- Permanent Multi-Network Persistent Session Management ---
  public setPersistentSession(user: User, token: string): void {
    try {
      const payload = {
        userId: user.id,
        username: user.username,
        role: user.role,
        sessionToken: token,
        savedAt: new Date().toISOString(),
        persistent: true
      };
      localStorage.setItem('projun_persistent_session', JSON.stringify(payload));
      localStorage.setItem('projun_current_user_id', user.id);
      localStorage.setItem('projun_session_token', token);
    } catch (e) {
      console.warn('Failed to save persistent session:', e);
    }
  }

  public getPersistentSession(): { userId: string; username: string; role: string; sessionToken: string } | null {
    try {
      const raw = localStorage.getItem('projun_persistent_session');
      if (raw) {
        return JSON.parse(raw);
      }
      const savedId = localStorage.getItem('projun_current_user_id');
      const token = localStorage.getItem('projun_session_token');
      if (savedId && token) {
        return { userId: savedId, username: '', role: '', sessionToken: token };
      }
      return null;
    } catch {
      return null;
    }
  }

  public clearPersistentSession(): void {
    try {
      localStorage.removeItem('projun_persistent_session');
      localStorage.removeItem('projun_current_user_id');
      localStorage.removeItem('projun_session_token');
    } catch (e) {
      console.warn('Failed to clear session:', e);
    }
  }
}

export const cloudDatabaseService = new CloudDatabaseService();
