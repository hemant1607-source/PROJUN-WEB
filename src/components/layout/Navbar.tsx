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
  X,
  Sparkles,
  Gamepad2,
  CheckSquare,
  Home,
  Heart,
  Calendar,
  Stethoscope,
  Info,
  Phone,
  FileText
} from 'lucide-react';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { AppLogo } from '../common/AppLogo';
import { LanguageSelector } from '../common/LanguageSelector';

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

  const handleMobileNav = (view: string) => {
    setIsMobileMenuOpen(false);
    onNavigateView(view);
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
                      22 Activities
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
            {/* Accessibility Font Scaling (Desktop & Mobile) */}
            <div className="accessibility-pill desktop-only-control">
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
              style={{ width: '36px', height: '36px' }}
              aria-label="Toggle High Contrast"
            >
              <Eye size={16} />
            </button>

            {/* Language Selector */}
            <LanguageSelector />

            {/* Voice Narration */}
            <button
              className={`btn btn-outline btn-icon ${settings.voiceNarration ? 'active' : ''}`}
              onClick={toggleVoiceNarration}
              title={settings.voiceNarration ? 'Voice Narration ON' : 'Voice Narration OFF'}
              style={{ width: '36px', height: '36px', color: settings.voiceNarration ? 'var(--primary)' : 'var(--text-muted)' }}
              aria-label="Toggle Voice Narration"
            >
              {settings.voiceNarration ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Emergency SOS for Patient */}
            {isAuthenticated && role === 'ELDERLY_USER' && (
              <button
                className="btn btn-danger"
                onClick={onOpenSOS}
                style={{ padding: '6px 14px', fontSize: '0.82rem', fontWeight: 700 }}
              >
                <ShieldAlert size={15} />
                <span>SOS</span>
              </button>
            )}

            {/* Desktop Auth Buttons */}
            <div className="desktop-auth-buttons">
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
                    style={{ width: '36px', height: '36px', color: 'var(--danger)' }}
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Drawer Trigger */}
            <button
              className="btn btn-outline btn-icon mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ width: '38px', height: '38px' }}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer Navigation */}
      {isMobileMenuOpen && (
        <div
          className="mobile-drawer-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)',
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
        >
          <div
            className="mobile-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '85%',
              maxWidth: '360px',
              height: '100%',
              backgroundColor: '#0b1120',
              borderLeft: '1px solid rgba(99, 102, 241, 0.3)',
              boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              padding: 'var(--space-5)',
              overflowY: 'auto'
            }}
          >
            {/* Drawer Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AppLogo size={36} borderRadius="10px" />
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>PROJUN</span>
              </div>
              <button
                className="btn btn-ghost btn-icon"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ width: '36px', height: '36px' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* User Badge if Authenticated */}
            {isAuthenticated && currentUser && (
              <div
                style={{
                  backgroundColor: 'rgba(99, 102, 241, 0.12)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-3)',
                  marginBottom: 'var(--space-4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#ffffff' }}>
                    {currentUser.fullName}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#93c5fd' }}>
                    @{currentUser.username} • {currentUser.mobileNumber}
                  </div>
                </div>
                {getRoleBadge(role)}
              </div>
            )}

            {/* Mobile Language Selector */}
            <div style={{ marginBottom: 'var(--space-3)' }}>
              <LanguageSelector />
            </div>

            {/* Navigation List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              {!isAuthenticated ? (
                <>
                  <button
                    className={`btn ${currentView === 'PUBLIC_LOGIN' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_LOGIN')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <LogIn size={18} />
                    <span>Log In to Account</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_REGISTER' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_REGISTER')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <UserPlus size={18} />
                    <span>Create Account (All Countries)</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_EXPLORE' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_EXPLORE')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem', color: '#38bdf8' }}
                  >
                    <Sparkles size={18} />
                    <span>Explore 22 Activities</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_LANDING' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_LANDING')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <Home size={18} />
                    <span>Home Overview</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_ABOUT' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_ABOUT')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <Info size={18} />
                    <span>About Platform</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_FEATURES' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_FEATURES')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <CheckSquare size={18} />
                    <span>Features</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_USER_GUIDANCE' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_USER_GUIDANCE')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <BookOpen size={18} />
                    <span>User Guidance Manual</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_FOR_FAMILIES' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_FOR_FAMILIES')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <Heart size={18} />
                    <span>For Mentors & Family</span>
                  </button>
                  <button
                    className={`btn ${currentView === 'PUBLIC_FOR_DOCTORS' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleMobileNav('PUBLIC_FOR_DOCTORS')}
                    style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                  >
                    <Stethoscope size={18} />
                    <span>Clinical Centers</span>
                  </button>
                </>
              ) : (
                <>
                  {role === 'ELDERLY_USER' && (
                    <>
                      <button
                        className={`btn ${currentView === 'ELDERLY_HOME' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('ELDERLY_HOME')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Home size={18} />
                        <span>Home Dashboard</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'TASKS_MANAGER' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('TASKS_MANAGER')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem', color: '#38bdf8' }}
                      >
                        <CheckSquare size={18} />
                        <span>Daily Routine Checklist</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'GAMES_HUB' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('GAMES_HUB')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Gamepad2 size={18} />
                        <span>12 Cognitive Activities</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'MIND_JOURNEY' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('MIND_JOURNEY')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Sparkles size={18} />
                        <span>Mind Journey Progress</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'MEMORY_JOURNAL' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('MEMORY_JOURNAL')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Heart size={18} />
                        <span>Memory Journal</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'USER_PROFILE' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('USER_PROFILE')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <User size={18} />
                        <span>Profile & Settings</span>
                      </button>
                    </>
                  )}

                  {role === 'CAREGIVER' && (
                    <>
                      <button
                        className={`btn ${currentView === 'CAREGIVER_DASHBOARD' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('CAREGIVER_DASHBOARD')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Heart size={18} />
                        <span>Mentor Dashboard</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'CAREGIVER_REMINDERS' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('CAREGIVER_REMINDERS')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Calendar size={18} />
                        <span>Care Routines</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'USER_PROFILE' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('USER_PROFILE')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <User size={18} />
                        <span>Profile & Settings</span>
                      </button>
                    </>
                  )}

                  {role === 'DOCTOR' && (
                    <>
                      <button
                        className={`btn ${currentView === 'DOCTOR_DASHBOARD' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('DOCTOR_DASHBOARD')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <Stethoscope size={18} />
                        <span>Clinical Roster</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'DOCTOR_REPORT' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('DOCTOR_REPORT')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <FileText size={18} />
                        <span>Summary Reports</span>
                      </button>
                      <button
                        className={`btn ${currentView === 'USER_PROFILE' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => handleMobileNav('USER_PROFILE')}
                        style={{ justifyContent: 'flex-start', fontSize: '0.95rem' }}
                      >
                        <User size={18} />
                        <span>Profile & Settings</span>
                      </button>
                    </>
                  )}

                  {/* Sign Out Action in Mobile Drawer */}
                  <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
                    <button
                      className="btn btn-outline"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      style={{ width: '100%', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.4)' }}
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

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
