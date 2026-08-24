export type UserRole = 'ELDERLY_USER' | 'PATIENT' | 'CAREGIVER' | 'DOCTOR' | 'ADMIN';

export type TextSize = 'normal' | 'large' | 'extra-large';

export type CognitiveDomain = 
  | 'memory' 
  | 'attention' 
  | 'pattern' 
  | 'speed' 
  | 'language' 
  | 'executive';

export type GameType = 
  // 12 Original Cognitive Games
  | 'memory-match' 
  | 'picture-recall' 
  | 'word-recall' 
  | 'number-recall' 
  | 'pattern-recognition' 
  | 'simple-calculation' 
  | 'object-matching' 
  | 'sequence-memory' 
  | 'attention-challenge' 
  | 'category-sorting' 
  | 'family-photo-recall' 
  | 'routine-sequencing'
  // 10 Patient-Friendly Games (13 to 22)
  | 'memory-pairs'
  | 'what-changed'
  | 'remember-order'
  | 'find-different'
  | 'daily-object-memory'
  | 'simple-routine-order'
  | 'face-name-memory'
  | 'sound-memory'
  | 'number-memory'
  | 'color-shape-memory';

export type DifficultyLevel = 'beginner' | 'easy' | 'moderate' | 'advanced';

export type MindJourneyStage = 
  | 'BEGINNING' 
  | 'EXPLORING' 
  | 'PRACTICING' 
  | 'BUILDING' 
  | 'GROWING' 
  | 'CONNECTING';

export type TrendStatus = 'improving' | 'stable' | 'needs-practice';

// --- 18-Level Progressive Ranking System ---
export type RankTier = 
  | 'BEGINNER' 
  | 'ALPHA' 
  | 'BETA' 
  | 'GAMMA' 
  | 'MASTER' 
  | 'PERFECTION';

export type PatientRank = 
  | 'BEGINNER_1' 
  | 'BEGINNER_2' 
  | 'BEGINNER_3' 
  | 'ALPHA_1' 
  | 'ALPHA_2' 
  | 'ALPHA_3' 
  | 'BETA_1' 
  | 'BETA_2' 
  | 'BETA_3' 
  | 'GAMMA_1' 
  | 'GAMMA_2' 
  | 'GAMMA_3' 
  | 'MASTER_1' 
  | 'MASTER_2' 
  | 'MASTER_3' 
  | 'PERFECTION_1' 
  | 'PERFECTION_2' 
  | 'PERFECTION_3';

export interface RankHistoryEntry {
  id: string;
  userId: string;
  previousRank: PatientRank;
  newRank: PatientRank;
  performanceScore: number;
  reason: string;
  createdAt: string;
}

export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'low' | 'medium' | 'high';

export interface CaregiverAlert {
  id: string;
  caregiverId: string;
  mentorId?: string;
  patientId: string;
  patientName?: string;
  alertType?: 'SUDDEN_DECLINE' | 'SUSTAINED_DECLINE' | 'INACTIVITY' | 'RANK_DROP' | 'RANK_PROMOTION' | 'MILESTONE_ACHIEVED' | 'PERFORMANCE_DECLINE' | string;
  type?: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  previousRank?: PatientRank;
  newRank?: PatientRank;
  recentAccuracy?: number;
  recentResponseTime?: number;
  contextualMetrics?: {
    accuracyDropPercent?: number;
    reactionTimeIncreasePercent?: number;
    hoursInactive?: number;
    recentAccuracy?: number;
    movingAvgAccuracy?: number;
    recentReactionTimeMs?: number;
    movingAvgReactionTimeMs?: number;
  };
  isRead: boolean;
  read?: boolean;
  createdAt: string;
}

export type MentorPerformanceAlert = CaregiverAlert;

// 20 Supported Global Languages
export type SupportedLanguage = 
  | 'en' // English
  | 'hi' // Hindi
  | 'es' // Spanish
  | 'fr' // French
  | 'de' // German
  | 'pt' // Portuguese
  | 'it' // Italian
  | 'ar' // Arabic (RTL)
  | 'zh' // Chinese
  | 'ja' // Japanese
  | 'ko' // Korean
  | 'bn' // Bengali
  | 'mr' // Marathi
  | 'te' // Telugu
  | 'ta' // Tamil
  | 'gu' // Gujarati
  | 'kn' // Kannada
  | 'ml' // Malayalam
  | 'pa' // Punjabi
  | 'ur'; // Urdu (RTL)

export interface User {
  id: string;
  fullName: string;
  username: string; // e.g. "proto123" (lowercase)
  mobileNumber: string; // e.g. "+91 9876543210"
  email?: string;
  dateOfBirth?: string;
  passwordHash: string;
  role: UserRole;
  avatar?: string;
  preferredName?: string;
  language?: SupportedLanguage;
  currentRank?: PatientRank;
  rankScore?: number;
  rankProgress?: number;
  createdAt: string;
}

export type ConnectionStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'REVOKED';

export interface ConnectionRequest {
  id: string;
  fromUserId: string;
  fromUserName: string;
  fromUsername: string;
  fromRole: UserRole;
  toUserId: string;
  toUsername: string;
  toRole: UserRole;
  type: 'MENTOR_LINK' | 'DOCTOR_LINK';
  relationship?: string;
  connectionCode?: string;
  status: ConnectionStatus;
  createdAt: string;
}

export interface PatientMentorConnection {
  id: string;
  patientId: string;
  patientName: string;
  patientUsername: string;
  mentorId: string;
  mentorName: string;
  mentorUsername: string;
  relationship: string;
  status: ConnectionStatus;
  connectedAt: string;
  authorizedPermissions: {
    viewActivities: boolean;
    viewMood: boolean;
    viewReminders: boolean;
    manageReminders: boolean;
    sendMessages: boolean;
  };
}

export type CaregiverPatientMapping = PatientMentorConnection;

export interface PatientDoctorConnection {
  id: string;
  patientId: string;
  patientName: string;
  patientUsername: string;
  doctorId: string;
  doctorName: string;
  doctorUsername: string;
  qualification: string;
  hospital: string;
  status: ConnectionStatus;
  authorizedAt: string;
}

export type DoctorVerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED';

export interface DoctorProfile {
  id: string;
  userId: string;
  name: string;
  username: string;
  title: string;
  qualification: string;
  specialization: string;
  registrationNumber: string;
  hospital: string;
  experienceYears: number;
  location: string;
  verificationStatus: DoctorVerificationStatus;
  isDemo: boolean;
  avatar?: string;
}

export interface TrustedDoctorResource {
  id: string;
  name: string;
  title: string;
  institution: string;
  city: string;
  specialty: string;
  accreditation: string;
  contactInfo: string;
  isRealWorldDirectory: boolean;
}

export interface ElderlyProfile {
  id: string;
  userId: string;
  name: string;
  username: string;
  preferredName: string;
  age: number;
  avatar?: string;
  streakDays: number;
  lastActiveDate: string;
  completedToday: boolean;
  overallCognitiveIndex: number;
  mindJourneyStage: MindJourneyStage;
  mindJourneyProgress: number; // 0 - 100
  favoriteActivity: GameType;
  currentRank: PatientRank;
  rankScore: number;
  rankProgress: number;
  performanceTrend: TrendStatus;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface TelemetryClick {
  timestamp: number;
  latencyMs: number;
  targetId?: string | number;
  isCorrect: boolean;
}

export interface RawGameTelemetry {
  startTime: number;
  endTime: number;
  clicks: TelemetryClick[];
  incorrectPositions?: (string | number)[];
  adaptiveAdjustmentsApplied?: number;
}

export interface GameSessionResult {
  id: string;
  userId: string;
  gameId?: string;
  gameType: GameType;
  gameTitle: string;
  domain: CognitiveDomain;
  score: number;
  maxScore: number;
  accuracy: number;
  durationSeconds: number;
  reactionTimeMs?: number;
  mistakes: number;
  timestamp: string;
  difficulty: DifficultyLevel;
  mindJourneyProgressAwarded: number;
  feedbackMessage: string;
  rawTelemetry?: RawGameTelemetry;
}

export interface CognitiveBaseline {
  id: string;
  userId: string;
  metricType: 'accuracy' | 'reaction_time' | 'error_rate' | 'completion_time';
  baselineValue: number;
  lastUpdated: string;
}

export interface StatisticalSummary {
  rolling7Day: {
    averageAccuracy: number;
    averageReactionTimeMs: number;
    averageErrorCount: number;
    sessionsCount: number;
    accuracyTrend: 'up' | 'down' | 'stable';
    latencyTrend: 'improving' | 'declining' | 'stable';
  };
  rolling30Day: {
    averageAccuracy: number;
    averageReactionTimeMs: number;
    averageErrorCount: number;
    sessionsCount: number;
  };
  inactivityHours: number;
  lastSessionDate: string | null;
}

export interface PersonalMilestone {
  id: string;
  userId: string;
  type: 'STREAK' | 'SPEED_IMPROVEMENT' | 'ACCURACY_MASTERY' | 'DOMAIN_EXPLORER' | 'CONSISTENCY';
  title: string;
  description: string;
  icon: string;
  achievedAt: string;
  metricValue?: string;
}

export interface DomainScore {
  domain: CognitiveDomain;
  name: string;
  currentScore: number;
  baselineScore: number;
  trend: TrendStatus;
  changePercent: number;
  activitiesCompleted: number;
  description: string;
}

export type ReminderCategory = 'medication' | 'hydration' | 'meal' | 'activity' | 'family' | 'appointment' | 'walk';

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  time: string; // "08:30 AM"
  category: ReminderCategory;
  completed: boolean;
  frequency: 'daily' | 'twice-daily' | 'weekly' | 'custom';
  note?: string;
  soundEnabled: boolean;
  createdAt: string;
}

export type MoodRating = 'great' | 'good' | 'okay' | 'low' | 'not-well';

export interface MoodEntry {
  id: string;
  userId: string;
  rating: MoodRating;
  note?: string;
  timestamp: string;
}

export interface MemoryPhoto {
  id: string;
  userId: string;
  title: string;
  description: string;
  photoUrl: string;
  year?: string;
  peopleInPhoto: string[];
  relationship: string;
  location?: string;
  audioPromptUrl?: string;
  createdAt: string;
}

export interface ClinicalNote {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  title: string;
  content: string;
  recommendations?: string;
  category?: 'routine' | 'observation' | 'caregiver-discussion' | 'follow-up';
}

export type AppointmentStatus = 'UPCOMING' | 'COMPLETED' | 'CANCELLED';
export type AppointmentType = 'IN_PERSON' | 'VIDEO';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  reason?: string;
  status: AppointmentStatus;
  type?: AppointmentType;
  notes?: string;
  locationOrLink?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface EngagementAlert {
  id: string;
  patientId: string;
  patientName: string;
  title?: string;
  type: 'DROP_IN_ENGAGEMENT' | 'MISSED_ROUTINE' | 'CONSISTENT_STREAK';
  severity: 'low' | 'medium' | 'high';
  message: string;
  suggestedAction: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface AIRecommendation {
  id: string;
  patientId: string;
  title: string;
  recommendedGame: GameType;
  domain: CognitiveDomain;
  difficulty: DifficultyLevel;
  rationale: string;
  caregiverInsight: string;
  confidence: number;
  generatedAt: string;
  actionCallout: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: UserRole;
  action: string;
  details: string;
  ipAddress: string;
}

export interface AccessibilitySettings {
  textSize: TextSize;
  highContrast: boolean;
  soundEffects: boolean;
  voiceNarration: boolean;
  reducedMotion: boolean;
}

export type ViewState = string;
export type ActiveView = string;
