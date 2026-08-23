import React from 'react';
import { Home, Sparkles, Gamepad2, Image, ShieldAlert, CheckSquare, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenSOS: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate, onOpenSOS }) => {
  const { role } = useAuth();
  const { playSound } = useAccessibility();

  if (role !== 'ELDERLY_USER') return null;

  const handleItemClick = (view: string) => {
    playSound('tap');
    onNavigate(view);
  };

  return (
    <nav className="bottom-nav-bar" aria-label="Mobile navigation">
      <button
        className={`bottom-nav-item ${currentView === 'ELDERLY_HOME' ? 'active' : ''}`}
        onClick={() => handleItemClick('ELDERLY_HOME')}
        aria-label="Home Dashboard"
      >
        <Home size={22} />
        <span>Home</span>
      </button>

      <button
        className={`bottom-nav-item ${currentView === 'TASKS_MANAGER' ? 'active' : ''}`}
        onClick={() => handleItemClick('TASKS_MANAGER')}
        aria-label="Daily Routine Checklist"
      >
        <CheckSquare size={22} />
        <span>Tasks</span>
      </button>

      <button
        className={`bottom-nav-item ${currentView === 'GAMES_HUB' ? 'active' : ''}`}
        onClick={() => handleItemClick('GAMES_HUB')}
        aria-label="Cognitive Games Hub"
      >
        <Gamepad2 size={22} />
        <span>Games</span>
      </button>

      <button
        className={`bottom-nav-item ${currentView === 'MIND_JOURNEY' ? 'active' : ''}`}
        onClick={() => handleItemClick('MIND_JOURNEY')}
        aria-label="Mind Journey Progress"
      >
        <Sparkles size={22} />
        <span>Journey</span>
      </button>

      <button
        className={`bottom-nav-item ${currentView === 'USER_PROFILE' ? 'active' : ''}`}
        onClick={() => handleItemClick('USER_PROFILE')}
        aria-label="User Profile"
      >
        <User size={22} />
        <span>Profile</span>
      </button>

      <button
        className="bottom-nav-item"
        onClick={onOpenSOS}
        style={{ color: 'var(--danger)' }}
        aria-label="Emergency SOS"
      >
        <ShieldAlert size={22} />
        <span style={{ fontWeight: 800 }}>SOS</span>
      </button>
    </nav>
  );
};
