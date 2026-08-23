import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { UserRole } from '../../types';
import {
  Volume2,
  VolumeX,
  Eye,
  LogOut,
  ShieldAlert,
  User,
  LogIn,
  UserPlus,
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { AppLogo } from '../common/AppLogo';

interface NavbarProps {
  currentView: string;
  onNavigateView: (view: string) => void;
  onOpenSOS: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigateView, onOpenSOS }) => {
  const { currentUser, role, isAuthenticated, logout } = useAuth();
  const { settings, setTextSize, toggleHighContrast, toggleVoiceNarration } = useAccessibility();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isGuidanceModalOpen, setIsGuidanceModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getRoleBadge = (r: UserRole | null) => {
    switch (r) {
      case 'ELDERLY_USER': return <span className="badge badge-primary">👴 Patient</span>;
      case 'CAREGIVER': return <span className="badge badge-success">🤝 Mentor</span>;
      case 'DOCTOR': return <span className="badge badge-cyan">🩺 Specialist</span>;
      case 'ADMIN': return <span className="badge badge-danger">🛡️ Admin</span>;
      default: return null;
    }
  };

  const handleLogoutConfirm = () => {
    logout();
    setIsLogoutModalOpen(false);
    setIsMobileMenuOpen(false);
    onNavigateView('PUBLIC_LOGIN');
  };

  return (
    <>
      <header
        className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}
        style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '0 var(--space-4)' }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%'
          }}
        >
          {/* Brand Logo */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', cursor: 'pointer', flexShrink: 0 }}
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigateView(
                isAuthenticated
                  ? (role === 'CAREGIVER'
                      ? 'CAREGIVER_DASHBOARD'
                      : role === 'DOCTOR'
                      ? 'DOCTOR_DASHBOARD'
                      : role === 'ADMIN'
                      ? 'ADMIN_DASHBOARD'
                      : 'ELDERLY_HOME')
                  : 'PUBLIC_LANDING'
              );
            }}
          >
            <AppLogo
              size={40}
              className="mascot-avatar-small"
              style={{
                border: '1px solid rgba(99, 102, 241, 0.4)',
                background: 'rgba(15, 23, 42, 0.8)'
              }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: 'calc(1.25rem * var(--font-scale))',
                    fontWeight: 800,
                    letterSpacing: '-0.025em',
                    background: 'linear-gradient(135deg, #ffffff 0%, #c7d2fe 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  PROJUN
                </span>
                <span className="badge badge-primary" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                  SIH 2024
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav-links">
            {!isAuthenticated ? (
              <>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_LANDING' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_LANDING')}
                >
                  Home
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_EXPLORE' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_EXPLORE')}
                  style={{ color: '#38bdf8', fontWeight: 700 }}
                >
                  ✨ Explore Activities
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_ABOUT' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_ABOUT')}
                >
                  About
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_FEATURES' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_FEATURES')}
                >
                  Features
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_USER_GUIDANCE' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_USER_GUIDANCE')}
                >
                  User Guidance
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_FOR_FAMILIES' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_FOR_FAMILIES')}
                >
                  For Mentors
                </button>
                <button
                  className={`btn btn-ghost ${currentView === 'PUBLIC_FOR_DOCTORS' ? 'active' : ''}`}
                  onClick={() => onNavigateView('PUBLIC_FOR_DOCTORS')}
                >
                  Clinical Centers
                </button>
              </>
            ) : (
              <>
                {role === 'ELDERLY_USER' && (
                  <>
                    <button
                      className={`btn btn-ghost ${currentView === 'ELDERLY_HOME' ? 'active' : ''}`}
                      onClick={() => onNavigateView('ELDERLY_HOME')}
                    >
                      Home
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'TASKS_MANAGER' ? 'active' : ''}`}
                      onClick={() => onNavigateView('TASKS_MANAGER')}
                      style={{ color: '#38bdf8', fontWeight: 700 }}
                    >
                      📋 Daily Tasks
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'GAMES_HUB' ? 'active' : ''}`}
                      onClick={() => onNavigateView('GAMES_HUB')}
                    >
                      12 Activities
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'MIND_JOURNEY' ? 'active' : ''}`}
                      onClick={() => onNavigateView('MIND_JOURNEY')}
                    >
                      Mind Journey
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'MEMORY_JOURNAL' ? 'active' : ''}`}
                      onClick={() => onNavigateView('MEMORY_JOURNAL')}
                    >
                      Memories
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'MUSIC_REMINISCENCE' ? 'active' : ''}`}
                      onClick={() => onNavigateView('MUSIC_REMINISCENCE')}
                    >
                      🎵 Music
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'USER_PROFILE' ? 'active' : ''}`}
                      onClick={() => onNavigateView('USER_PROFILE')}
                    >
                      👤 Profile
                    </button>
                  </>
                )}

                {role === 'CAREGIVER' && (
                  <>
                    <button
                      className={`btn btn-ghost ${currentView === 'CAREGIVER_DASHBOARD' ? 'active' : ''}`}
                      onClick={() => onNavigateView('CAREGIVER_DASHBOARD')}
                    >
                      Mentor Hub
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'CAREGIVER_REMINDERS' ? 'active' : ''}`}
                      onClick={() => onNavigateView('CAREGIVER_REMINDERS')}
                    >
                      Care Routines
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'CAREGIVER_MESSAGES' ? 'active' : ''}`}
                      onClick={() => onNavigateView('CAREGIVER_MESSAGES')}
                    >
                      Messages
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'USER_PROFILE' ? 'active' : ''}`}
                      onClick={() => onNavigateView('USER_PROFILE')}
                    >
                      👤 Profile
                    </button>
                  </>
                )}

                {role === 'DOCTOR' && (
                  <>
                    <button
                      className={`btn btn-ghost ${currentView === 'DOCTOR_DASHBOARD' ? 'active' : ''}`}
                      onClick={() => onNavigateView('DOCTOR_DASHBOARD')}
                    >
                      Clinical Roster
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'DOCTOR_REPORT' ? 'active' : ''}`}
                      onClick={() => onNavigateView('DOCTOR_REPORT')}
                    >
                      Summary Reports
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'USER_PROFILE' ? 'active' : ''}`}
                      onClick={() => onNavigateView('USER_PROFILE')}
                    >
                      👤 Profile
                    </button>
                  </>
                )}

                {role === 'ADMIN' && (
                  <>
                    <button
                      className={`btn btn-ghost ${currentView === 'ADMIN_DASHBOARD' ? 'active' : ''}`}
                      onClick={() => onNavigateView('ADMIN_DASHBOARD')}
                    >
                      Admin Console
                    </button>
                    <button
                      className={`btn btn-ghost ${currentView === 'USER_PROFILE' ? 'active' : ''}`}
                      onClick={() => onNavigateView('USER_PROFILE')}
                    >
                      👤 Profile
                    </button>
                  </>
                )}

                <button
                  className="btn btn-ghost"
                  onClick={() => setIsGuidanceModalOpen(true)}
                  title="Open User Guidance Manual"
                >
                  <BookOpen size={15} />
                  <span>Manual</span>
                </button>
              </>
            )}
          </nav>

          {/* Right Actions & Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {/* Accessibility Font Scaling */}
            <div className="accessibility-pill">
              <button
                className={`btn btn-ghost ${settings.textSize === 'normal' ? 'active' : ''}`}
                onClick={() => setTextSize('normal')}
                style={{ minHeight: '28px', padding: '0 8px', fontSize: '0.75rem' }}
                title="Normal Text Size"
              >
                A
              </button>
              <button
                className={`btn btn-ghost ${settings.textSize === 'large' ? 'active' : ''}`}
                onClick={() => setTextSize('large')}
                style={{ minHeight: '28px', padding: '0 8px', fontSize: '0.88rem', fontWeight: 700 }}
                title="Large Text Size"
              >
                A+
              </button>
              <button
                className={`btn btn-ghost ${settings.textSize === 'extra-large' ? 'active' : ''}`}
                onClick={() => setTextSize('extra-large')}
                style={{ minHeight: '28px', padding: '0 8px', fontSize: '1rem', fontWeight: 800 }}
                title="Extra Large Text Size"
              >
                A++
              </button>
            </div>

            {/* High Contrast */}
            <button
              className={`btn btn-outline btn-icon ${settings.highContrast ? 'active' : ''}`}
              onClick={toggleHighContrast}
              title="Toggle High Contrast"
              style={{ width: '34px', height: '34px' }}
              aria-label="Toggle High Contrast"
            >
              <Eye size={15} />
            </button>

            {/* Voice Narration */}
            <button
              className={`btn btn-outline btn-icon ${settings.voiceNarration ? 'active' : ''}`}
              onClick={toggleVoiceNarration}
              title={settings.voiceNarration ? 'Voice Narration ON' : 'Voice Narration OFF'}
              style={{ width: '34px', height: '34px', color: settings.voiceNarration ? 'var(--primary)' : 'var(--text-muted)' }}
              aria-label="Toggle Voice Narration"
            >
              {settings.voiceNarration ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            {/* Emergency SOS for Patient */}
            {isAuthenticated && role === 'ELDERLY_USER' && (
              <button
                className="btn btn-danger"
                onClick={onOpenSOS}
                style={{ padding: '6px 14px', fontSize: '0.82rem', fontWeight: 700 }}
              >
                <ShieldAlert size={14} />
                <span>SOS</span>
              </button>
            )}

            {/* Auth Buttons */}
            {!isAuthenticated ? (
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  className="btn btn-outline"
                  onClick={() => onNavigateView('PUBLIC_LOGIN')}
                  style={{ fontSize: '0.85rem', padding: '6px 14px' }}
                >
                  <LogIn size={15} />
                  <span>Log In</span>
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => onNavigateView('PUBLIC_REGISTER')}
                  style={{ fontSize: '0.85rem', padding: '6px 14px' }}
                >
                  <UserPlus size={15} />
                  <span>Sign Up</span>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  onClick={() => onNavigateView('USER_PROFILE')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  title="Open Your Profile & Settings"
                >
                  <User size={14} color="var(--primary)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>@{currentUser?.username}</span>
                  {getRoleBadge(role)}
                </div>

                <button
                  className="btn btn-outline btn-icon"
                  onClick={() => setIsLogoutModalOpen(true)}
                  title="Sign Out"
                  style={{ width: '34px', height: '34px', color: 'var(--danger)' }}
                >
                  <LogOut size={15} />
                </button>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              className="btn btn-outline btn-icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ display: 'none', width: '34px', height: '34px' }}
              id="mobile-nav-toggle"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceModalOpen}
        onClose={() => setIsGuidanceModalOpen(false)}
      />

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div className="modal-overlay" onClick={() => setIsLogoutModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Sign Out Confirmation</h3>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Are you sure you want to log out of your session? Your profile state will be securely preserved.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setIsLogoutModalOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleLogoutConfirm}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
