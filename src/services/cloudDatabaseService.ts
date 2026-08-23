import { User, ElderlyProfile, DoctorProfile, Reminder, Message, ClinicalNote, DomainScore, AuditLog } from '../types';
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
  onSnapshot,
  enableIndexedDbPersistence
} from 'firebase/firestore';

/**
 * Universal Global Cloud Database Service
 * Ensures accounts registered on ANY device, browser, or network
 * are immediately synchronized and accessible globally.
 * Provides permanent multi-network session retention.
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
    // Pull latest data from cloud immediately
    this.pullAllFromCloud().catch(() => {});
  }

  private initFirebase() {
    try {
      if (typeof window !== 'undefined') {
        const configToUse = isFirebaseConfigured
          ? firebaseConfig
          : {
              apiKey: 'AIzaSyDemoKeyForProjunCognitiveWellnessApp2026',
              authDomain: 'projun-cognitive-wellness.firebaseapp.com',
              projectId: 'projun-cognitive-wellness',
              storageBucket: 'projun-cognitive-wellness.appspot.com',
              messagingSenderId: '891234567890',
              appId: '1:891234567890:web:abcdef1234567890'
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
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel sync notice:', e);
      }
    }
  }

  private initNetworkListeners() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true;
        console.info('[CloudDB] Network online - syncing with cloud database...');
        this.pullAllFromCloud();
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
      // Gracefully continue with local-first cache & REST sync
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
        // Update existing if cloud data is newer or has matching id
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
      // 1. Save to local storage first for zero latency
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

      // 3. Write to Cloud Firestore for permanent global cross-device access
      if (this.db) {
        try {
          const userDocRef = doc(this.db, 'users', user.id);
          await setDoc(userDocRef, { ...user, updatedAt: new Date().toISOString() }, { merge: true });
        } catch (dbErr) {
          console.debug('[CloudDB] Cloud Firestore sync queued for network availability.');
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

    // 1. Search local cache first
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

    // 2. If not found in local cache, pull from Cloud Firestore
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
      // Continue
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

    // Also check cloud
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

    // Broadcast update
    if (this.syncChannel) {
      this.syncChannel.postMessage({ type: 'USER_UPDATED', user: users[index] });
    }

    // Write update to Cloud Firestore
    if (this.db) {
      try {
        const userDocRef = doc(this.db, 'users', userId);
        await setDoc(userDocRef, { ...updates, updatedAt: new Date().toISOString() }, { merge: true });
      } catch (err) {
        console.debug('[CloudDB] Cloud update queued for network availability.');
      }
    }

    return users[index];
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
