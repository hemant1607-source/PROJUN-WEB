import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ElderlyProfile,
  DoctorProfile,
  DomainScore,
  Reminder,
  MoodEntry,
  MemoryPhoto,
  ClinicalNote,
  Appointment,
  Message,
  EngagementAlert,
  AIRecommendation,
  AuditLog,
  GameSessionResult,
  ConnectionRequest,
  PatientMentorConnection,
  PatientDoctorConnection,
  TrustedDoctorResource,
  GameType,
  CognitiveDomain,
  DifficultyLevel,
  MindJourneyStage,
  MoodRating,
  AppointmentStatus,
  PatientRank,
  RankHistoryEntry,
  MentorPerformanceAlert
} from '../types';
import { storageService } from '../services/storageService';
import { aiRecommendationService } from '../services/aiRecommendationService';
import { rankingService } from '../services/rankingService';
import { soundService } from '../services/soundService';
import { nativeService } from '../services/nativeService';
import { useAuth } from './AuthContext';

interface AppDataContextType {
  elderlyProfile: ElderlyProfile;
  domainScores: DomainScore[];
  reminders: Reminder[];
  moodEntries: MoodEntry[];
  memoryPhotos: MemoryPhoto[];
  messages: Message[];
  auditLogs: AuditLog[];
  pastSessions: GameSessionResult[];
  aiRecommendation: AIRecommendation;
  connectionRequests: ConnectionRequest[];
  patientMentorConnections: PatientMentorConnection[];
  trustedDoctorsDirectory: TrustedDoctorResource[];
  registeredDoctors: DoctorProfile[];
  rankHistory: RankHistoryEntry[];
  mentorAlerts: MentorPerformanceAlert[];
  newCelebrationRank: PatientRank | null;
  setNewCelebrationRank: (rank: PatientRank | null) => void;
  
  // Actions
  recordGameSession: (session: Omit<GameSessionResult, 'id' | 'userId' | 'timestamp' | 'mindJourneyProgressAwarded'>) => void;
  toggleReminder: (id: string) => void;
  addReminder: (rem: Omit<Reminder, 'id' | 'userId' | 'completed' | 'createdAt'>) => void;
  deleteReminder: (id: string) => void;
  addMoodEntry: (rating: MoodRating, note?: string) => void;
  addMemoryPhoto: (photo: Omit<MemoryPhoto, 'id' | 'userId' | 'createdAt'>) => void;
  deleteMemoryPhoto: (id: string) => void;
  sendMessage: (recipientId: string, recipientName: string, content: string) => void;
  sendConnectionRequest: (targetUsername: string, type: 'MENTOR_LINK' | 'DOCTOR_LINK', relationship?: string) => { success: boolean; error?: string };
  acceptConnectionRequest: (requestId: string) => void;
  rejectConnectionRequest: (requestId: string) => void;
  revokeConnection: (connectionId: string) => void;
  verifyDoctor: (doctorId: string, status: 'VERIFIED' | 'REJECTED' | 'SUSPENDED') => void;
  markAlertAsRead: (alertId: string) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const currentUserId = currentUser?.id || 'usr_default';

  const [elderlyProfile, setElderlyProfile] = useState<ElderlyProfile>(() => {
    return storageService.getElderlyProfile(currentUserId);
  });

  const [domainScores, setDomainScores] = useState<DomainScore[]>(() => {
    return storageService.getDomainScores();
  });

  const [reminders, setReminders] = useState<Reminder[]>(() => {
    return storageService.getReminders(currentUserId);
  });

  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(() => {
    return storageService.getMoodEntries(currentUserId);
  });

  const [memoryPhotos, setMemoryPhotos] = useState<MemoryPhoto[]>(() => {
    return storageService.getMemoryPhotos(currentUserId);
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    return storageService.getMessages();
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    return storageService.getAuditLogs();
  });

  const [pastSessions, setPastSessions] = useState<GameSessionResult[]>(() => {
    return storageService.getGameSessions();
  });

  const [connectionRequests, setConnectionRequests] = useState<ConnectionRequest[]>(() => {
    return storageService.getConnectionRequests();
  });

  const [patientMentorConnections, setPatientMentorConnections] = useState<PatientMentorConnection[]>(() => {
    return storageService.getPatientMentorConnections();
  });

  const [registeredDoctors, setRegisteredDoctors] = useState<DoctorProfile[]>(() => {
    return storageService.getDoctors();
  });

  const [rankHistory, setRankHistory] = useState<RankHistoryEntry[]>(() => {
    return storageService.getRankHistory(currentUserId);
  });

  const [mentorAlerts, setMentorAlerts] = useState<MentorPerformanceAlert[]>(() => {
    return storageService.getMentorAlerts();
  });

  const [newCelebrationRank, setNewCelebrationRank] = useState<PatientRank | null>(null);

  const trustedDoctorsDirectory = storageService.getTrustedDoctorsDirectory();

  // Reload data when active user changes
  useEffect(() => {
    if (currentUser) {
      setElderlyProfile(storageService.getElderlyProfile(currentUser.id));
      setReminders(storageService.getReminders(currentUser.id));
      setMoodEntries(storageService.getMoodEntries(currentUser.id));
      setMemoryPhotos(storageService.getMemoryPhotos(currentUser.id));
      setConnectionRequests(storageService.getConnectionRequests());
      setPatientMentorConnections(storageService.getPatientMentorConnections());
      setRegisteredDoctors(storageService.getDoctors());
      setAuditLogs(storageService.getAuditLogs());
      setRankHistory(storageService.getRankHistory(currentUser.id));
      setMentorAlerts(storageService.getMentorAlerts());
    }
  }, [currentUser]);

  // Dynamic AI Recommendation
  const aiRecommendation = aiRecommendationService.generateRecommendation(
    currentUser?.preferredName || 'Senior Citizen',
    pastSessions,
    domainScores,
    currentUserId
  );

  // Record Game Session, Evaluate Rank & Award Progress
  const recordGameSession = useCallback(
    (sessionData: Omit<GameSessionResult, 'id' | 'userId' | 'timestamp' | 'mindJourneyProgressAwarded'>) => {
      const progressAwarded = Math.round((sessionData.accuracy / 100) * 8) + 2; // e.g. +8 progress points
      const newSession: GameSessionResult = {
        ...sessionData,
        id: `sess_${Date.now()}`,
        userId: currentUserId,
        timestamp: new Date().toISOString(),
        mindJourneyProgressAwarded: progressAwarded
      };

      const prevRank = elderlyProfile.currentRank;

      storageService.saveGameSession(newSession);
      const updatedSessions = [newSession, ...pastSessions];
      setPastSessions(updatedSessions);

      // Refresh Profile & Rank
      const updatedProfile = storageService.getElderlyProfile(currentUserId);
      setElderlyProfile(updatedProfile);
      setRankHistory(storageService.getRankHistory(currentUserId));
      setMentorAlerts(storageService.getMentorAlerts());

      // If promoted, trigger celebration
      if (prevRank && updatedProfile.currentRank && prevRank !== updatedProfile.currentRank) {
        const prevIdx = rankingService.getRankIndex(prevRank);
        const newIdx = rankingService.getRankIndex(updatedProfile.currentRank);
        if (newIdx > prevIdx) {
          setNewCelebrationRank(updatedProfile.currentRank);
        }
      }

      // Update Domain Scores
      const updatedScores = domainScores.map((ds) => {
        if (ds.domain === sessionData.domain) {
          const scoreDelta = sessionData.accuracy >= 75 ? 2 : 0;
          return {
            ...ds,
            currentScore: Math.min(100, ds.currentScore + scoreDelta),
            activitiesCompleted: ds.activitiesCompleted + 1,
            trend: (sessionData.accuracy >= 75 ? 'improving' : 'stable') as any
          };
        }
        return ds;
      });
      storageService.saveDomainScores(updatedScores);
      setDomainScores(updatedScores);

      storageService.logAudit(
        currentUserId,
        currentUser?.fullName || 'Patient',
        'ELDERLY_USER',
        'GAME_COMPLETED',
        `Completed ${sessionData.gameTitle} with ${sessionData.accuracy}% accuracy`
      );
    },
    [currentUserId, currentUser, domainScores, pastSessions, elderlyProfile.currentRank]
  );

  const markAlertAsRead = useCallback((alertId: string) => {
    storageService.markMentorAlertRead(alertId);
    setMentorAlerts(storageService.getMentorAlerts());
  }, []);

  const toggleReminder = useCallback((id: string) => {
    setReminders((prev) => {
      const target = prev.find((r) => r.id === id);
      const isNowCompleted = target ? !target.completed : false;
      const updated = prev.map((r) => (r.id === id ? { ...r, completed: isNowCompleted } : r));
      storageService.saveReminders(currentUserId, updated);
      if (isNowCompleted) {
        soundService.playSuccess(true);
        nativeService.hapticSuccess();
      }
      return updated;
    });
  }, [currentUserId]);

  const addReminder = useCallback((rem: Omit<Reminder, 'id' | 'userId' | 'completed' | 'createdAt'>) => {
    const newRem: Reminder = {
      ...rem,
      id: `rem_${Date.now()}`,
      userId: currentUserId,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setReminders((prev) => {
      const updated = [newRem, ...prev];
      storageService.saveReminders(currentUserId, updated);
      return updated;
    });
    soundService.playSuccess(true);
  }, [currentUserId]);

  const deleteReminder = useCallback((id: string) => {
    setReminders((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      storageService.saveReminders(currentUserId, updated);
      return updated;
    });
    soundService.playTap(true);
  }, [currentUserId]);

  const addMoodEntry = useCallback((rating: MoodRating, note?: string) => {
    const newEntry: MoodEntry = {
      id: `mood_${Date.now()}`,
      userId: currentUserId,
      rating,
      note,
      timestamp: new Date().toISOString()
    };
    setMoodEntries((prev) => {
      const updated = [newEntry, ...prev];
      storageService.saveMoodEntries(currentUserId, updated);
      return updated;
    });
    soundService.playSuccess(true);
  }, [currentUserId]);

  const addMemoryPhoto = useCallback((photo: Omit<MemoryPhoto, 'id' | 'userId' | 'createdAt'>) => {
    const newPhoto: MemoryPhoto = {
      ...photo,
      id: `photo_${Date.now()}`,
      userId: currentUserId,
      createdAt: new Date().toISOString()
    };
    setMemoryPhotos((prev) => {
      const updated = [newPhoto, ...prev];
      storageService.saveMemoryPhotos(currentUserId, updated);
      return updated;
    });
    soundService.playSuccess(true);
  }, [currentUserId]);

  const deleteMemoryPhoto = useCallback((id: string) => {
    setMemoryPhotos((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      storageService.saveMemoryPhotos(currentUserId, updated);
      return updated;
    });
    soundService.playTap(true);
  }, [currentUserId]);

  const sendMessage = useCallback((recipientId: string, recipientName: string, content: string) => {
    if (!content.trim()) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUserId,
      senderName: currentUser?.fullName || 'User',
      senderRole: currentUser?.role || 'ELDERLY_USER',
      recipientId,
      recipientName,
      content: content.trim(),
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages((prev) => {
      const updated = [newMsg, ...prev];
      storageService.saveMessages(updated);
      return updated;
    });
    soundService.playSuccess(true);
  }, [currentUserId, currentUser]);

  const sendConnectionRequest = useCallback((targetUsername: string, type: 'MENTOR_LINK' | 'DOCTOR_LINK', relationship?: string) => {
    if (!currentUser) return { success: false, error: 'Not logged in.' };
    const res = storageService.sendConnectionRequest({
      fromUser: currentUser,
      targetUsername,
      type,
      relationship
    });
    if (res.success) {
      setConnectionRequests(storageService.getConnectionRequests());
      soundService.playSuccess(true);
    }
    return res;
  }, [currentUser]);

  const acceptConnectionRequest = useCallback((requestId: string) => {
    const success = storageService.acceptConnectionRequest(requestId);
    if (success) {
      setConnectionRequests(storageService.getConnectionRequests());
      setPatientMentorConnections(storageService.getPatientMentorConnections());
      soundService.playSuccess(true);
    }
  }, []);

  const rejectConnectionRequest = useCallback((requestId: string) => {
    const success = storageService.rejectConnectionRequest(requestId);
    if (success) {
      setConnectionRequests(storageService.getConnectionRequests());
      soundService.playTap(true);
    }
  }, []);

  const revokeConnection = useCallback((connectionId: string) => {
    const success = storageService.revokeConnection(connectionId, currentUserId);
    if (success) {
      setPatientMentorConnections(storageService.getPatientMentorConnections());
      soundService.playTap(true);
    }
  }, [currentUserId]);

  const verifyDoctor = useCallback((doctorId: string, status: 'VERIFIED' | 'REJECTED' | 'SUSPENDED') => {
    storageService.updateDoctorVerification(doctorId, status);
    setRegisteredDoctors(storageService.getDoctors());
    soundService.playSuccess(true);
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        elderlyProfile,
        domainScores,
        reminders,
        moodEntries,
        memoryPhotos,
        messages,
        auditLogs,
        pastSessions,
        aiRecommendation,
        connectionRequests,
        patientMentorConnections,
        trustedDoctorsDirectory,
        registeredDoctors,
        rankHistory,
        mentorAlerts,
        newCelebrationRank,
        setNewCelebrationRank,
        recordGameSession,
        toggleReminder,
        addReminder,
        deleteReminder,
        addMoodEntry,
        addMemoryPhoto,
        deleteMemoryPhoto,
        sendMessage,
        sendConnectionRequest,
        acceptConnectionRequest,
        rejectConnectionRequest,
        revokeConnection,
        verifyDoctor,
        markAlertAsRead
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = (): AppDataContextType => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
};
