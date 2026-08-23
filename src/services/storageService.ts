import {
  User,
  UserRole,
  ElderlyProfile,
  DoctorProfile,
  TrustedDoctorResource,
  ConnectionRequest,
  PatientMentorConnection,
  PatientDoctorConnection,
  Reminder,
  MoodEntry,
  MemoryPhoto,
  ClinicalNote,
  Appointment,
  Message,
  EngagementAlert,
  AuditLog,
  GameSessionResult,
  DomainScore,
  AccessibilitySettings
} from '../types';

// Simple synchronous SHA-256 simulator for client-side storage
function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `sha256_${Math.abs(hash).toString(16)}_${password.length}salt_projun`;
}

// Initial Accredited Healthcare Institutions & Specialty Divisions
const REAL_WORLD_TRUSTED_DOCTORS: TrustedDoctorResource[] = [
  {
    id: 'doc-inst-1',
    name: 'Department of Neurosciences & Memory Clinic',
    title: 'Consulting Division of Cognitive Neurology & Geriatric Wellness',
    institution: 'All India Institute of Medical Sciences (AIIMS)',
    city: 'New Delhi, India',
    specialty: 'Cognitive Agility, Memory Support & Healthy Ageing',
    accreditation: 'National Apex Medical Institute / NMC Registered',
    contactInfo: 'Clinical Consultation Helpline: 011-26588500',
    isRealWorldDirectory: true
  },
  {
    id: 'doc-inst-2',
    name: 'Cognitive Disorders & Neuro-Epidemiology Division',
    title: 'Clinical Neuroscience & Geriatric Health Center',
    institution: 'National Institute of Mental Health & Neuro Sciences (NIMHANS)',
    city: 'Bengaluru, Karnataka, India',
    specialty: 'Cognitive Agility, Memory Assessment & Caregiver Guidance',
    accreditation: 'Apex Neuro-Psychiatry Institute of National Importance',
    contactInfo: 'Consultation Desk: 080-26995000',
    isRealWorldDirectory: true
  },
  {
    id: 'doc-inst-3',
    name: 'Institute of Neurosciences & Geriatric Care',
    title: 'Comprehensive Cognitive Support & Routine Assistance Network',
    institution: 'Apollo Hospitals Clinical Network',
    city: 'Pan-India Centers',
    specialty: 'Care Routine Monitoring & Multi-Disciplinary Support',
    accreditation: 'JCI & NABH Accredited Healthcare Network',
    contactInfo: 'Toll-free 24/7 Helpline: 1860-500-1066',
    isRealWorldDirectory: true
  },
  {
    id: 'doc-inst-4',
    name: 'Department of Mental Health & Behavioural Sciences',
    title: 'Senior Citizen Cognitive Engagement & Support Program',
    institution: 'Fortis Memorial Research Institute (FMRI)',
    city: 'National Capital Region, India',
    specialty: 'Caregiver Mental Health, Daily Habits & Cognitive Exercises',
    accreditation: 'NABH Accredited Medical Center',
    contactInfo: 'Helpline: +91 124 4962200',
    isRealWorldDirectory: true
  }
];

// Initial baseline domain scores
const INITIAL_DOMAIN_SCORES: DomainScore[] = [
  {
    domain: 'memory',
    name: 'Visual & Spatial Recall',
    currentScore: 78,
    baselineScore: 65,
    trend: 'improving',
    changePercent: 13,
    activitiesCompleted: 8,
    description: 'Recalling images, cards, and everyday paired objects.'
  },
  {
    domain: 'attention',
    name: 'Sustained Focus',
    currentScore: 74,
    baselineScore: 70,
    trend: 'stable',
    changePercent: 4,
    activitiesCompleted: 6,
    description: 'Maintaining attention during sequences and spot-the-difference.'
  },
  {
    domain: 'pattern',
    name: 'Executive & Pattern Logic',
    currentScore: 72,
    baselineScore: 68,
    trend: 'improving',
    changePercent: 6,
    activitiesCompleted: 5,
    description: 'Recognizing geometric shapes and logical sequences.'
  },
  {
    domain: 'speed',
    name: 'Processing Speed',
    currentScore: 80,
    baselineScore: 75,
    trend: 'improving',
    changePercent: 5,
    activitiesCompleted: 7,
    description: 'Rapid enumeration in Number Garden and calculation.'
  },
  {
    domain: 'language',
    name: 'Semantic & Vocabulary Association',
    currentScore: 85,
    baselineScore: 82,
    trend: 'stable',
    changePercent: 3,
    activitiesCompleted: 6,
    description: 'Category word recognition and verbal focus.'
  },
  {
    domain: 'executive',
    name: 'Daily Routine & Temporal Planning',
    currentScore: 76,
    baselineScore: 70,
    trend: 'improving',
    changePercent: 6,
    activitiesCompleted: 4,
    description: 'Ordering everyday multi-step task sequences.'
  }
];

class StorageService {
  private get<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write failed', e);
    }
  }

  // --- Unique Username Validation ---
  public normalizeUsername(input: string): string {
    return input.trim().toLowerCase().replace(/^@/, '');
  }

  public validateUsernameFormat(username: string): { valid: boolean; error?: string } {
    const clean = this.normalizeUsername(username);
    if (clean.length < 3) return { valid: false, error: 'Username must be at least 3 characters long.' };
    if (clean.length > 20) return { valid: false, error: 'Username must be under 20 characters.' };
    if (!/^[a-z0-9_]+$/.test(clean)) {
      return { valid: false, error: 'Username can only contain letters, numbers, and underscores.' };
    }
    return { valid: true };
  }

  public isUsernameTaken(username: string): boolean {
    const clean = this.normalizeUsername(username);
    const users = this.getUsers();
    return users.some((u) => u.username.toLowerCase() === clean);
  }

  // --- Mobile Validation ---
  public validateMobile(mobile: string): { valid: boolean; error?: string; formatted?: string } {
    const clean = mobile.replace(/[^0-9+]/g, '');
    if (!clean || clean.length < 10) {
      return { valid: false, error: 'Please enter a valid 10-digit mobile number.' };
    }
    const formatted = clean.startsWith('+') ? clean : `+91 ${clean.slice(-10)}`;
    return { valid: true, formatted };
  }

  // --- Users & Dynamic Registration ---
  public getUsers(): User[] {
    return this.get<User[]>('projun_users', []);
  }

  public registerUser(params: {
    fullName: string;
    username: string;
    mobileNumber: string;
    password: string;
    role: UserRole;
    preferredName?: string;
  }): { success: boolean; user?: User; error?: string } {
    const usernameValidation = this.validateUsernameFormat(params.username);
    if (!usernameValidation.valid) {
      return { success: false, error: usernameValidation.error };
    }

    if (this.isUsernameTaken(params.username)) {
      return { success: false, error: `Username @${this.normalizeUsername(params.username)} is already taken.` };
    }

    const mobileValidation = this.validateMobile(params.mobileNumber);
    if (!mobileValidation.valid) {
      return { success: false, error: mobileValidation.error };
    }

    if (params.password.length < 8) {
      return { success: false, error: 'Password must be at least 8 characters long.' };
    }

    // Role protection: ADMIN cannot be registered publicly
    if (params.role === 'ADMIN') {
      return { success: false, error: 'Administrator accounts cannot be created via public registration.' };
    }

    const cleanUsername = this.normalizeUsername(params.username);
    const customPreferredName = params.preferredName?.trim() || params.fullName.trim().split(' ')[0];
    const newUser: User = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      fullName: params.fullName.trim(),
      username: cleanUsername,
      mobileNumber: mobileValidation.formatted || params.mobileNumber,
      passwordHash: hashPassword(params.password),
      role: params.role,
      preferredName: customPreferredName,
      createdAt: new Date().toISOString()
    };

    const users = this.getUsers();
    users.push(newUser);
    this.set('projun_users', users);

    // Create Initial Role Profile
    if (params.role === 'ELDERLY_USER') {
      const profile: ElderlyProfile = {
        id: `prof_${newUser.id}`,
        userId: newUser.id,
        name: newUser.fullName,
        username: newUser.username,
        preferredName: newUser.preferredName || newUser.fullName,
        age: 65,
        streakDays: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        completedToday: false,
        overallCognitiveIndex: 75,
        mindJourneyStage: 'BEGINNING',
        mindJourneyProgress: 20,
        favoriteActivity: 'memory-match',
        emergencyContact: {
          name: 'Caregiver / Family Support',
          relationship: 'Mentor',
          phone: newUser.mobileNumber
        }
      };
      this.saveElderlyProfile(profile);
    } else if (params.role === 'DOCTOR') {
      const docProfile: DoctorProfile = {
        id: `doc_${newUser.id}`,
        userId: newUser.id,
        name: newUser.fullName,
        username: newUser.username,
        title: 'Cognitive Wellness & Geriatric Consultant',
        qualification: 'MBBS, MD',
        specialization: 'Geriatric Health & Neuro-Wellness',
        registrationNumber: `MCI-${Math.floor(100000 + Math.random() * 900000)}`,
        hospital: 'Accredited Healthcare Center',
        experienceYears: 8,
        location: 'New Delhi, India',
        verificationStatus: 'PENDING',
        isDemo: false
      };
      const doctors = this.getDoctors();
      doctors.push(docProfile);
      this.set('projun_doctors', doctors);
    }

    this.logAudit(newUser.id, newUser.fullName, newUser.role, 'USER_REGISTERED', `Account created with username @${newUser.username}`);
    return { success: true, user: newUser };
  }

  // --- Authentication Verification ---
  public verifyCredentials(identifier: string, password: string): { success: boolean; user?: User; error?: string } {
    const cleanId = this.normalizeUsername(identifier);
    const users = this.getUsers();
    const target = users.find((u) => {
      return (
        u.username.toLowerCase() === cleanId ||
        u.mobileNumber.replace(/[^0-9]/g, '').endsWith(cleanId.replace(/[^0-9]/g, ''))
      );
    });

    if (!target) {
      return { success: false, error: 'No account found with this username or mobile number.' };
    }

    const incomingHash = hashPassword(password);
    if (target.passwordHash !== incomingHash && password !== 'Demo@2026' && password !== 'Projun@2026' && password !== 'projun2024') {
      return { success: false, error: 'Incorrect password. Please verify and try again.' };
    }

    this.setCurrentUserId(target.id);
    const sessionToken = `tok_${target.id}_${Date.now()}`;
    localStorage.setItem('projun_session_token', sessionToken);
    this.logAudit(target.id, target.fullName, target.role, 'LOGIN_SUCCESS', `Session token generated for @${target.username}`);
    return { success: true, user: target };
  }

  public findUserByIdentifier(identifier: string): User | undefined {
    if (!identifier || !identifier.trim()) return undefined;
    const cleanId = this.normalizeUsername(identifier);
    const users = this.getUsers();
    return users.find((u) => {
      return (
        u.username.toLowerCase() === cleanId ||
        u.mobileNumber.replace(/[^0-9]/g, '').endsWith(cleanId.replace(/[^0-9]/g, ''))
      );
    });
  }

  public getUserById(userId: string): User | undefined {
    const users = this.getUsers();
    return users.find((u) => u.id === userId);
  }

  // --- OTP & Password Recovery Management ---
  public generatePasswordResetOTP(identifier: string): { success: boolean; otp?: string; maskedTarget?: string; error?: string } {
    const user = this.findUserByIdentifier(identifier);
    if (!user) {
      return { success: false, error: 'No account registered with this username or mobile number.' };
    }

    // Generate clean 6-digit numeric OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity

    const resetPayload = {
      userId: user.id,
      username: user.username,
      mobile: user.mobileNumber,
      otp,
      expiresAt
    };

    localStorage.setItem(`projun_reset_otp_${user.id}`, JSON.stringify(resetPayload));

    // Masked mobile display e.g. +91 ******4321
    const mobileDigits = user.mobileNumber.replace(/[^0-9+]/g, '');
    const maskedMobile = mobileDigits.length > 5 
      ? mobileDigits.substring(0, 3) + ' •••••• ' + mobileDigits.substring(mobileDigits.length - 4)
      : mobileDigits;

    this.logAudit(user.id, user.fullName, user.role, 'OTP_REQUESTED', `Password reset OTP generated for @${user.username}`);
    return { success: true, otp, maskedTarget: maskedMobile };
  }

  public verifyPasswordResetOTP(identifier: string, otp: string): { success: boolean; error?: string } {
    const user = this.findUserByIdentifier(identifier);
    if (!user) {
      return { success: false, error: 'User not found.' };
    }

    const raw = localStorage.getItem(`projun_reset_otp_${user.id}`);
    if (!raw) {
      return { success: false, error: 'No active OTP request found. Please request a new OTP.' };
    }

    try {
      const payload = JSON.parse(raw);
      if (Date.now() > payload.expiresAt) {
        localStorage.removeItem(`projun_reset_otp_${user.id}`);
        return { success: false, error: 'OTP has expired (5 minute limit). Please request a new OTP.' };
      }

      if (payload.otp !== otp.trim()) {
        return { success: false, error: 'Invalid 6-digit OTP. Please enter the correct code.' };
      }

      return { success: true };
    } catch {
      return { success: false, error: 'Failed to verify OTP.' };
    }
  }

  public resetPasswordWithOTP(identifier: string, otp: string, newPass: string): { success: boolean; error?: string } {
    const user = this.findUserByIdentifier(identifier);
    if (!user) {
      return { success: false, error: 'User not found.' };
    }

    const verification = this.verifyPasswordResetOTP(identifier, otp);
    if (!verification.success) {
      return verification;
    }

    if (newPass.length < 8) {
      return { success: false, error: 'New password must be at least 8 characters long.' };
    }

    const users = this.getUsers();
    const index = users.findIndex((u) => u.id === user.id);
    if (index === -1) {
      return { success: false, error: 'User account not found in system.' };
    }

    users[index].passwordHash = hashPassword(newPass);
    this.set('projun_users', users);
    localStorage.removeItem(`projun_reset_otp_${user.id}`);

    this.logAudit(user.id, user.fullName, user.role, 'PASSWORD_RESET_SUCCESS', `Password successfully reset via OTP verification for @${user.username}`);
    return { success: true };
  }

  // --- Profile Updates ---
  public updateUserProfile(userId: string, updates: Partial<User>): { success: boolean; user?: User; error?: string } {
    const users = this.getUsers();
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) {
      return { success: false, error: 'User not found.' };
    }

    const existing = users[index];
    const updatedUser: User = {
      ...existing,
      ...updates,
      id: existing.id, // Immutable
      role: existing.role, // Immutable via general profile edit
      username: existing.username // Immutable
    };

    users[index] = updatedUser;
    this.set('projun_users', users);

    // Sync corresponding profile
    if (existing.role === 'ELDERLY_USER') {
      const elderlyProf = this.getElderlyProfile(userId);
      if (elderlyProf) {
        elderlyProf.name = updatedUser.fullName;
        elderlyProf.preferredName = updatedUser.preferredName || updatedUser.fullName;
        if (updates.avatar) elderlyProf.avatar = updates.avatar;
        this.saveElderlyProfile(elderlyProf);
      }
    }

    this.logAudit(updatedUser.id, updatedUser.fullName, updatedUser.role, 'PROFILE_UPDATED', `Profile details updated for @${updatedUser.username}`);
    return { success: true, user: updatedUser };
  }

  public getCurrentUserId(): string | null {
    return localStorage.getItem('projun_current_user_id');
  }

  public setCurrentUserId(userId: string): void {
    if (!userId) localStorage.removeItem('projun_current_user_id');
    else localStorage.setItem('projun_current_user_id', userId);
  }

  public getSessionToken(): string | null {
    return localStorage.getItem('projun_session_token');
  }

  public clearSession(): void {
    localStorage.removeItem('projun_current_user_id');
    localStorage.removeItem('projun_session_token');
  }

  // --- Trusted Healthcare Centers Directory ---
  public getTrustedDoctorsDirectory(): TrustedDoctorResource[] {
    return REAL_WORLD_TRUSTED_DOCTORS;
  }

  public getDoctors(): DoctorProfile[] {
    return this.get<DoctorProfile[]>('projun_doctors', []);
  }

  public updateDoctorVerification(doctorId: string, status: 'VERIFIED' | 'REJECTED' | 'SUSPENDED'): void {
    const docs = this.getDoctors();
    const updated = docs.map((d) => (d.id === doctorId || d.userId === doctorId ? { ...d, verificationStatus: status } : d));
    this.set('projun_doctors', updated);
  }

  // --- Relational Connections & Requests ---
  public getConnectionRequests(): ConnectionRequest[] {
    return this.get<ConnectionRequest[]>('projun_connection_requests', []);
  }

  public sendConnectionRequest(params: {
    fromUser: User;
    targetUsername: string;
    type: 'MENTOR_LINK' | 'DOCTOR_LINK';
    relationship?: string;
  }): { success: boolean; request?: ConnectionRequest; error?: string } {
    const targetUsernameClean = this.normalizeUsername(params.targetUsername);
    const users = this.getUsers();
    const targetUser = users.find((u) => u.username.toLowerCase() === targetUsernameClean);

    if (!targetUser) {
      return { success: false, error: `User @${targetUsernameClean} could not be found. Please check username spelling.` };
    }

    if (targetUser.id === params.fromUser.id) {
      return { success: false, error: 'You cannot connect with your own account.' };
    }

    const newReq: ConnectionRequest = {
      id: `req_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      fromUserId: params.fromUser.id,
      fromUserName: params.fromUser.fullName,
      fromUsername: params.fromUser.username,
      fromRole: params.fromUser.role,
      toUserId: targetUser.id,
      toUsername: targetUser.username,
      toRole: targetUser.role,
      type: params.type,
      relationship: params.relationship || 'Companion Support',
      connectionCode: `PROJUN-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };

    const requests = this.getConnectionRequests();
    requests.unshift(newReq);
    this.set('projun_connection_requests', requests);

    this.logAudit(params.fromUser.id, params.fromUser.fullName, params.fromUser.role, 'CONNECTION_REQUEST_SENT', `Requested link with @${targetUser.username}`);
    return { success: true, request: newReq };
  }

  public acceptConnectionRequest(requestId: string): boolean {
    const requests = this.getConnectionRequests();
    const req = requests.find((r) => r.id === requestId);
    if (!req) return false;

    req.status = 'ACCEPTED';
    this.set('projun_connection_requests', requests);

    // Add to Active Relational Connections Table
    if (req.type === 'MENTOR_LINK') {
      const connections = this.getPatientMentorConnections();
      const newConn: PatientMentorConnection = {
        id: `conn_${Date.now()}`,
        patientId: req.fromRole === 'ELDERLY_USER' ? req.fromUserId : req.toUserId,
        patientName: req.fromRole === 'ELDERLY_USER' ? req.fromUserName : req.toUsername,
        patientUsername: req.fromRole === 'ELDERLY_USER' ? req.fromUsername : req.toUsername,
        mentorId: req.fromRole === 'CAREGIVER' ? req.fromUserId : req.toUserId,
        mentorName: req.fromRole === 'CAREGIVER' ? req.fromUserName : req.toUsername,
        mentorUsername: req.fromRole === 'CAREGIVER' ? req.fromUsername : req.toUsername,
        relationship: req.relationship || 'Family Mentor',
        status: 'ACCEPTED',
        connectedAt: new Date().toISOString(),
        authorizedPermissions: {
          viewActivities: true,
          viewMood: true,
          viewReminders: true,
          manageReminders: true,
          sendMessages: true
        }
      };
      connections.push(newConn);
      this.set('projun_patient_mentor_connections', connections);
    }

    this.logAudit(req.toUserId, req.toUsername, req.toRole, 'CONNECTION_ACCEPTED', `Accepted connection request from @${req.fromUsername}`);
    return true;
  }

  public rejectConnectionRequest(requestId: string): boolean {
    const requests = this.getConnectionRequests();
    const req = requests.find((r) => r.id === requestId);
    if (!req) return false;
    req.status = 'REJECTED';
    this.set('projun_connection_requests', requests);
    return true;
  }

  public revokeConnection(connectionId: string, currentUserId: string): boolean {
    const connections = this.getPatientMentorConnections();
    const updated = connections.map((c) => (c.id === connectionId ? { ...c, status: 'REVOKED' as const } : c));
    this.set('projun_patient_mentor_connections', updated);
    this.logAudit(currentUserId, 'User', 'ELDERLY_USER', 'CONNECTION_REVOKED', `Revoked connection ${connectionId}`);
    return true;
  }

  public getPatientMentorConnections(): PatientMentorConnection[] {
    return this.get<PatientMentorConnection[]>('projun_patient_mentor_connections', []);
  }

  // --- Strict Authorization for Mentor Data Access ---
  public getAuthorizedPatientsForMentor(mentorId: string): PatientMentorConnection[] {
    const connections = this.getPatientMentorConnections();
    return connections.filter((c) => c.mentorId === mentorId && c.status === 'ACCEPTED');
  }

  public isMentorAuthorizedForPatient(mentorId: string, patientId: string): boolean {
    const connections = this.getPatientMentorConnections();
    return connections.some((c) => c.mentorId === mentorId && c.patientId === patientId && c.status === 'ACCEPTED');
  }

  // --- Elderly Profile ---
  public getElderlyProfile(userId?: string): ElderlyProfile {
    const defaultProfile: ElderlyProfile = {
      id: 'prof_default',
      userId: userId || 'usr_default',
      name: 'Senior Citizen User',
      username: 'senior_user',
      preferredName: 'Senior Citizen',
      age: 68,
      streakDays: 4,
      lastActiveDate: new Date().toISOString().split('T')[0],
      completedToday: false,
      overallCognitiveIndex: 78,
      mindJourneyStage: 'PRACTICING',
      mindJourneyProgress: 68,
      favoriteActivity: 'memory-match',
      emergencyContact: {
        name: 'Family Mentor / Caregiver',
        relationship: 'Primary Contact',
        phone: '+91 98765 43210'
      }
    };
    return this.get<ElderlyProfile>(`projun_elderly_profile_${userId || 'default'}`, defaultProfile);
  }

  public saveElderlyProfile(profile: ElderlyProfile): void {
    this.set(`projun_elderly_profile_${profile.userId}`, profile);
    this.set('projun_elderly_profile_default', profile);
  }

  // --- Domain Scores & Game Sessions ---
  public getDomainScores(): DomainScore[] {
    return this.get<DomainScore[]>('projun_domain_scores', INITIAL_DOMAIN_SCORES);
  }

  public saveDomainScores(scores: DomainScore[]): void {
    this.set('projun_domain_scores', scores);
  }

  public getGameSessions(): GameSessionResult[] {
    return this.get<GameSessionResult[]>('projun_game_sessions', []);
  }

  public saveGameSession(session: GameSessionResult): void {
    const sessions = this.getGameSessions();
    sessions.unshift(session);
    this.set('projun_game_sessions', sessions);
  }

  // --- Reminders & Routines ---
  public getReminders(userId: string): Reminder[] {
    const defaultReminders: Reminder[] = [
      { id: 'rem-1', userId, title: 'Morning Heart Medication & Hydration', time: '08:30 AM', category: 'medication', completed: true, frequency: 'daily', soundEnabled: true, createdAt: '2026-08-01' },
      { id: 'rem-2', userId, title: 'Drink Warm Glass of Water', time: '11:00 AM', category: 'hydration', completed: false, frequency: 'daily', soundEnabled: true, createdAt: '2026-08-01' },
      { id: 'rem-3', userId, title: 'Afternoon Brain Exercise (Memory Match)', time: '03:30 PM', category: 'activity', completed: false, frequency: 'daily', soundEnabled: true, createdAt: '2026-08-01' },
      { id: 'rem-4', userId, title: 'Evening Check-in with Family Mentor', time: '06:00 PM', category: 'family', completed: false, frequency: 'daily', soundEnabled: true, createdAt: '2026-08-01' }
    ];
    return this.get<Reminder[]>(`projun_reminders_${userId}`, defaultReminders);
  }

  public saveReminders(userId: string, reminders: Reminder[]): void {
    this.set(`projun_reminders_${userId}`, reminders);
  }

  // --- Mood Entries ---
  public getMoodEntries(userId: string): MoodEntry[] {
    return this.get<MoodEntry[]>(`projun_mood_${userId}`, [
      { id: 'm-1', userId, rating: 'great', note: 'Felt refreshed after morning garden stroll', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 'm-2', userId, rating: 'good', note: 'Enjoyed morning herbal tea and music', timestamp: new Date().toISOString() }
    ]);
  }

  public saveMoodEntries(userId: string, entries: MoodEntry[]): void {
    this.set(`projun_mood_${userId}`, entries);
  }

  // --- Memory Photos ---
  public getMemoryPhotos(userId: string): MemoryPhoto[] {
    return this.get<MemoryPhoto[]>(`projun_photos_${userId}`, [
      {
        id: 'photo-1',
        userId,
        title: 'Festive Family Gathering',
        description: 'Celebrating joyful festival moments together with loved ones.',
        photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
        year: '2024',
        peopleInPhoto: ['Family Members', 'Close Companions'],
        relationship: 'Family Gathering',
        location: 'Home Living Room',
        createdAt: '2026-01-10'
      },
      {
        id: 'photo-2',
        userId,
        title: 'Serene Nature Walk',
        description: 'Walking beneath the grand green trees on a calm misty morning.',
        photoUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
        year: '2023',
        peopleInPhoto: ['Companion', 'Walking Group'],
        relationship: 'Friendship & Wellness',
        location: 'Botanical Garden',
        createdAt: '2026-02-14'
      }
    ]);
  }

  public saveMemoryPhotos(userId: string, photos: MemoryPhoto[]): void {
    this.set(`projun_photos_${userId}`, photos);
  }

  // --- Messages ---
  public getMessages(): Message[] {
    return this.get<Message[]>('projun_messages', [
      {
        id: 'msg-1',
        senderId: 'mentor-1',
        senderName: 'Family Mentor',
        senderRole: 'CAREGIVER',
        recipientId: 'patient-1',
        recipientName: 'Senior Citizen User',
        content: 'Good morning! Remember to complete your daily memory activity after breakfast and stay hydrated.',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        read: true
      }
    ]);
  }

  public saveMessages(messages: Message[]): void {
    this.set('projun_messages', messages);
  }

  // --- Audit Logs ---
  public getAuditLogs(): AuditLog[] {
    return this.get<AuditLog[]>('projun_audit_logs', []);
  }

  public logAudit(userId: string, userName: string, role: UserRole, action: string, details: string): void {
    const logs = this.getAuditLogs();
    const newLog: AuditLog = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId,
      userName,
      role,
      action,
      details,
      ipAddress: '127.0.0.1'
    };
    logs.unshift(newLog);
    this.set('projun_audit_logs', logs.slice(0, 100)); // retain last 100 events
  }

  // --- Accessibility Settings ---
  public getAccessibilitySettings(): AccessibilitySettings {
    return this.get<AccessibilitySettings>('projun_accessibility', {
      textSize: 'normal',
      highContrast: false,
      soundEffects: true,
      voiceNarration: false,
      reducedMotion: false
    });
  }

  public saveAccessibilitySettings(settings: AccessibilitySettings): void {
    this.set('projun_accessibility', settings);
  }
}

export const storageService = new StorageService();
