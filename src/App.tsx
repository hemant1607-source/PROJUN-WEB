import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { AppDataProvider } from './context/AppDataContext';
import { I18nProvider } from './context/I18nContext';
import { GameType, UserRole } from './types';
import { nativeService } from './services/nativeService';

// Layout
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { TopNoticeBanner } from './components/common/TopNoticeBanner';

// Public & Main Pages
import { LandingPage } from './components/public/LandingPage';
import { AboutPage } from './components/public/AboutPage';
import { FeaturesPage } from './components/public/FeaturesPage';
import { HowItWorksPage } from './components/public/HowItWorksPage';
import { ForFamiliesPage } from './components/public/ForFamiliesPage';
import { ForDoctorsPage } from './components/public/ForDoctorsPage';
import { AccessibilityPage } from './components/public/AccessibilityPage';
import { ContactPage } from './components/public/ContactPage';
import { LoginPage } from './components/public/LoginPage';
import { SignUpPage } from './components/public/SignUpPage';
import { ForgotPasswordPage } from './components/public/ForgotPasswordPage';
import { UserGuidanceManual } from './components/common/UserGuidanceManual';

// User & Elderly Views
import { UserProfilePage } from './components/user/UserProfilePage';
import { TasksManagerPage } from './components/elderly/TasksManagerPage';
import { ElderlyHome } from './components/elderly/ElderlyHome';
import { MindJourneyProgress } from './components/elderly/MindJourneyProgress';
import { MemoryJournal } from './components/elderly/MemoryJournal';
import { MusicReminiscence } from './components/elderly/MusicReminiscence';
import { AddReminderModal } from './components/elderly/AddReminderModal';

// Games
import { GamesHub } from './components/games/GamesHub';
import { GameContainer } from './components/games/GameContainer';

// Caregiver / Mentor Views
import { CaregiverDashboard } from './components/caregiver/CaregiverDashboard';
import { CaregiverReminders } from './components/caregiver/CaregiverReminders';
import { CaregiverMessages } from './components/caregiver/CaregiverMessages';

// Doctor Views
import { DoctorDashboard } from './components/doctor/DoctorDashboard';
import { DoctorReportView } from './components/doctor/DoctorReportView';
import { NewClinicalNoteModal, ScheduleAppointmentModal } from './components/doctor/DoctorModals';

// Admin Views
import { AdminDashboard } from './components/admin/AdminDashboard';

// Common Modals & Cursors
import { SOSModal } from './components/common/SOSModal';
import { VoiceAssistantModal } from './components/elderly/VoiceAssistantModal';
import { VoiceCommandAction } from './services/speechAssistantService';
import { CustomCursor } from './components/common/CustomCursor';
import { LiquidGlassWallpaper } from './components/common/LiquidGlassWallpaper';

const MainAppContent: React.FC = () => {
  const { role, isAuthenticated } = useAuth();
  const { playSound } = useAccessibility();

  // Navigation State: Lands directly on the main interactive website (No forced login wall!)
  const [currentView, setCurrentView] = useState<string>(() => {
    return isAuthenticated
      ? (role === 'CAREGIVER' ? 'CAREGIVER_DASHBOARD' : role === 'DOCTOR' ? 'DOCTOR_DASHBOARD' : role === 'ADMIN' ? 'ADMIN_DASHBOARD' : 'ELDERLY_HOME')
      : 'PUBLIC_LANDING';
  });

  // Banner state: Show non-intrusive progress reminder if not logged in
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('projun_progress_banner_dismissed') === 'true';
    } catch {
      return false;
    }
  });

  const handleDismissBanner = () => {
    setIsBannerDismissed(true);
    try {
      sessionStorage.setItem('projun_progress_banner_dismissed', 'true');
    } catch {}
  };

  // Modals State
  const [activeGameType, setActiveGameType] = useState<GameType | null>(null);
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
  const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);
  const [isNewNoteOpen, setIsNewNoteOpen] = useState(false);
  const [isScheduleAptOpen, setIsScheduleAptOpen] = useState(false);

  // Initialize Native Features gracefully
  useEffect(() => {
    nativeService.initializeApp(() => {
      // Custom Back Button interceptor
      if (activeGameType) {
        setActiveGameType(null);
        return true;
      }
      if (isSOSOpen) {
        setIsSOSOpen(false);
        return true;
      }
      if (isVoiceAssistantOpen) {
        setIsVoiceAssistantOpen(false);
        return true;
      }
      if (isAddReminderOpen) {
        setIsAddReminderOpen(false);
        return true;
      }
      if (isNewNoteOpen) {
        setIsNewNoteOpen(false);
        return true;
      }
      if (isScheduleAptOpen) {
        setIsScheduleAptOpen(false);
        return true;
      }
      if (currentView !== 'PUBLIC_LANDING' && currentView !== 'ELDERLY_HOME') {
        setCurrentView(isAuthenticated ? (role === 'CAREGIVER' ? 'CAREGIVER_DASHBOARD' : role === 'DOCTOR' ? 'DOCTOR_DASHBOARD' : 'ELDERLY_HOME') : 'PUBLIC_LANDING');
        return true;
      }
      return false;
    });

    nativeService.requestNotificationPermissions();
  }, [activeGameType, isSOSOpen, isVoiceAssistantOpen, isAddReminderOpen, isNewNoteOpen, isScheduleAptOpen, isAuthenticated, currentView, role]);

  // Instant direct play for any of the 22 games without requiring login
  const handleStartGame = (gameType: GameType) => {
    playSound('tap');
    setActiveGameType(gameType);
  };

  const handleVoiceCommand = (action: VoiceCommandAction) => {
    switch (action) {
      case 'GO_HOME':
        setCurrentView(isAuthenticated ? 'ELDERLY_HOME' : 'PUBLIC_LANDING');
        break;
      case 'START_ACTIVITY':
        handleStartGame('memory-match');
        break;
      case 'SHOW_REMINDERS':
        setCurrentView('TASKS_MANAGER');
        break;
      case 'OPEN_MEMORIES':
        setCurrentView('MEMORY_JOURNAL');
        break;
      case 'OPEN_GAMES':
        setCurrentView('PUBLIC_EXPLORE');
        break;
      case 'CALL_CAREGIVER':
      case 'TRIGGER_SOS':
        setIsSOSOpen(true);
        break;
      default:
        break;
    }
  };

  const handleLoginSuccess = (userRole: UserRole) => {
    if (userRole === 'ELDERLY_USER') setCurrentView('ELDERLY_HOME');
    else if (userRole === 'CAREGIVER') setCurrentView('CAREGIVER_DASHBOARD');
    else if (userRole === 'DOCTOR') setCurrentView('DOCTOR_DASHBOARD');
    else if (userRole === 'ADMIN') setCurrentView('ADMIN_DASHBOARD');
  };

  return (
    <div className="app-container">
      <LiquidGlassWallpaper />
      {/* Custom Precision Cursor */}
      <CustomCursor />

      {/* Top Banner: Reminds user to save progress without blocking access */}
      {!isAuthenticated && !isBannerDismissed && (
        <TopNoticeBanner
          onLogin={() => {
            playSound('tap');
            setCurrentView('PUBLIC_LOGIN');
          }}
          onRegister={() => {
            playSound('tap');
            setCurrentView('PUBLIC_REGISTER');
          }}
          onDismiss={handleDismissBanner}
        />
      )}

      {/* Navigation Header */}
      <Navbar
        currentView={currentView}
        onNavigateView={(view) => {
          playSound('tap');
          setCurrentView(view);
        }}
        onOpenSOS={() => setIsSOSOpen(true)}
      />

      {/* Main Content Body */}
      <main style={{ minHeight: 'calc(100vh - 140px)', paddingBottom: isAuthenticated && role === 'ELDERLY_USER' ? '90px' : '40px' }}>
        {/* Optional Clean Login, Sign Up & Password Recovery Views */}
        {currentView === 'PUBLIC_LOGIN' && (
          <LoginPage
            onSuccess={(r) => handleLoginSuccess(r)}
            onGoToRegister={() => setCurrentView('PUBLIC_REGISTER')}
            onGoToForgotPassword={() => setCurrentView('PUBLIC_FORGOT_PASSWORD')}
            onExploreWebsite={() => setCurrentView('PUBLIC_LANDING')}
          />
        )}
        {currentView === 'PUBLIC_REGISTER' && (
          <SignUpPage
            onSuccess={(r) => handleLoginSuccess(r)}
            onGoToLogin={() => setCurrentView('PUBLIC_LOGIN')}
          />
        )}
        {currentView === 'PUBLIC_FORGOT_PASSWORD' && (
          <ForgotPasswordPage
            onGoToLogin={() => setCurrentView('PUBLIC_LOGIN')}
          />
        )}

        {/* Main Website Landing & Activities Overview */}
        {currentView === 'PUBLIC_LANDING' && (
          <LandingPage
            onNavigateRole={(r) => {
              if (isAuthenticated) handleLoginSuccess(r);
              else setCurrentView('PUBLIC_LOGIN');
            }}
            onNavigatePublic={(view) => setCurrentView(view)}
            onStartGameDirect={(game) => handleStartGame(game)}
          />
        )}

        {/* Explore All 22 Activities (Accessible to everyone with 1-click play) */}
        {(currentView === 'PUBLIC_EXPLORE' || currentView === 'GAMES_HUB') && (
          <GamesHub onStartGame={handleStartGame} />
        )}

        {/* Informational & Research Views */}
        {currentView === 'PUBLIC_ABOUT' && <AboutPage />}
        {currentView === 'PUBLIC_FEATURES' && <FeaturesPage />}
        {currentView === 'PUBLIC_HOW_IT_WORKS' && <HowItWorksPage />}
        {currentView === 'PUBLIC_USER_GUIDANCE' && <UserGuidanceManual isFullPage={true} />}
        {currentView === 'PUBLIC_FOR_FAMILIES' && <ForFamiliesPage />}
        {currentView === 'PUBLIC_FOR_DOCTORS' && <ForDoctorsPage />}
        {currentView === 'PUBLIC_ACCESSIBILITY' && <AccessibilityPage />}
        {currentView === 'PUBLIC_CONTACT' && <ContactPage />}

        {/* User & Senior Views (Accessible anytime) */}
        {currentView === 'ELDERLY_HOME' && (
          <ElderlyHome
            onStartGame={handleStartGame}
            onOpenAddReminder={() => setIsAddReminderOpen(true)}
            onViewAllReminders={() => setCurrentView('TASKS_MANAGER')}
            onOpenMemories={() => setCurrentView('MEMORY_JOURNAL')}
            onOpenMusic={() => setCurrentView('MUSIC_REMINISCENCE')}
            onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
            onOpenSOS={() => setIsSOSOpen(true)}
          />
        )}
        {currentView === 'TASKS_MANAGER' && (
          <TasksManagerPage
            onBack={() => setCurrentView(isAuthenticated ? 'ELDERLY_HOME' : 'PUBLIC_LANDING')}
            onNavigateGame={handleStartGame}
          />
        )}
        {currentView === 'MIND_JOURNEY' && <MindJourneyProgress />}
        {currentView === 'MEMORY_JOURNAL' && (
          <MemoryJournal onStartPhotoGame={() => handleStartGame('family-photo-recall')} />
        )}
        {currentView === 'MUSIC_REMINISCENCE' && <MusicReminiscence />}

        {/* Global Profile Page */}
        {currentView === 'USER_PROFILE' && (
          <UserProfilePage
            onBack={() => {
              if (role === 'CAREGIVER') setCurrentView('CAREGIVER_DASHBOARD');
              else if (role === 'DOCTOR') setCurrentView('DOCTOR_DASHBOARD');
              else if (role === 'ADMIN') setCurrentView('ADMIN_DASHBOARD');
              else setCurrentView(isAuthenticated ? 'ELDERLY_HOME' : 'PUBLIC_LANDING');
            }}
          />
        )}

        {/* Mentor / Caregiver Views */}
        {currentView === 'CAREGIVER_DASHBOARD' && (
          <CaregiverDashboard
            onNavigateToMessages={() => setCurrentView('CAREGIVER_MESSAGES')}
            onNavigateToReminders={() => setCurrentView('CAREGIVER_REMINDERS')}
            onNavigateToPatientDetail={() => setCurrentView('CAREGIVER_DASHBOARD')}
          />
        )}
        {currentView === 'CAREGIVER_REMINDERS' && (
          <CaregiverReminders onBack={() => setCurrentView('CAREGIVER_DASHBOARD')} />
        )}
        {currentView === 'CAREGIVER_MESSAGES' && (
          <CaregiverMessages onBack={() => setCurrentView('CAREGIVER_DASHBOARD')} />
        )}

        {/* Doctor & Clinical Specialist Views */}
        {currentView === 'DOCTOR_DASHBOARD' && (
          <DoctorDashboard
            onOpenNewNote={() => setIsNewNoteOpen(true)}
            onOpenScheduleApt={() => setIsScheduleAptOpen(true)}
            onOpenFullReport={() => setCurrentView('DOCTOR_REPORT')}
          />
        )}
        {currentView === 'DOCTOR_REPORT' && (
          <DoctorReportView onBack={() => setCurrentView('DOCTOR_DASHBOARD')} />
        )}

        {/* Admin Console View */}
        {currentView === 'ADMIN_DASHBOARD' && <AdminDashboard />}
      </main>

      {/* Mobile Bottom Navigation for Senior Mode */}
      {(role === 'ELDERLY_USER' || currentView === 'ELDERLY_HOME' || currentView === 'TASKS_MANAGER' || currentView === 'MIND_JOURNEY') && (
        <BottomNav
          currentView={currentView}
          onNavigate={(view) => {
            playSound('tap');
            setCurrentView(view);
          }}
          onOpenSOS={() => setIsSOSOpen(true)}
        />
      )}

      {/* Global Footer */}
      <Footer onNavigate={(view) => {
        playSound('tap');
        setCurrentView(view);
      }} />

      {/* Modals */}
      {activeGameType && (
        <GameContainer
          gameType={activeGameType}
          onClose={() => setActiveGameType(null)}
        />
      )}

      <SOSModal isOpen={isSOSOpen} onClose={() => setIsSOSOpen(false)} />

      <VoiceAssistantModal
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
        onExecuteCommand={handleVoiceCommand}
      />

      <AddReminderModal
        isOpen={isAddReminderOpen}
        onClose={() => setIsAddReminderOpen(false)}
      />

      <NewClinicalNoteModal
        isOpen={isNewNoteOpen}
        onClose={() => setIsNewNoteOpen(false)}
      />

      <ScheduleAppointmentModal
        isOpen={isScheduleAptOpen}
        onClose={() => setIsScheduleAptOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <AccessibilityProvider>
        <I18nProvider>
          <AppDataProvider>
            <MainAppContent />
          </AppDataProvider>
        </I18nProvider>
      </AccessibilityProvider>
    </AuthProvider>
  );
}

export default App;
