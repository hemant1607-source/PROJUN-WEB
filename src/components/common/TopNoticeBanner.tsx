import React from 'react';
import { Sparkles, LogIn, UserPlus, X } from 'lucide-react';

interface TopNoticeBannerProps {
  onLogin: () => void;
  onRegister: () => void;
  onDismiss: () => void;
}

export const TopNoticeBanner: React.FC<TopNoticeBannerProps> = ({
  onLogin,
  onRegister,
  onDismiss,
}) => {
  return (
    <div
      className="top-notice-banner"
      style={{
        background: 'linear-gradient(90deg, rgba(30, 27, 75, 0.95) 0%, rgba(15, 23, 42, 0.98) 50%, rgba(17, 24, 39, 0.95) 100%)',
        borderBottom: '1px solid rgba(99, 102, 241, 0.35)',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.4)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        position: 'relative',
        zIndex: 1001,
        fontSize: '0.85rem',
      }}
    >
      {/* Banner Message */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: '#e0e7ff',
          flex: '1 1 320px',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#ffffff',
            flexShrink: 0,
            boxShadow: '0 0 8px rgba(99, 102, 241, 0.6)',
          }}
        >
          <Sparkles size={13} />
        </span>
        <span>
          <strong style={{ color: '#ffffff', fontWeight: 700 }}>Save Your Progress:</strong>{' '}
          <span style={{ color: '#c7d2fe' }}>
            Log in or sign up anytime to sync your cognitive scores, mind journey ranks, and care routines across devices.
          </span>
        </span>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
        <button
          className="btn btn-outline"
          onClick={onLogin}
          style={{
            fontSize: '0.78rem',
            padding: '4px 12px',
            height: '30px',
            minHeight: '30px',
            borderColor: 'rgba(99, 102, 241, 0.4)',
            color: '#e0e7ff',
          }}
        >
          <LogIn size={13} />
          <span>Log In</span>
        </button>

        <button
          className="btn btn-primary"
          onClick={onRegister}
          style={{
            fontSize: '0.78rem',
            padding: '4px 12px',
            height: '30px',
            minHeight: '30px',
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
            boxShadow: '0 2px 8px rgba(99, 102, 241, 0.4)',
          }}
        >
          <UserPlus size={13} />
          <span>Sign Up</span>
        </button>

        <button
          onClick={onDismiss}
          title="Dismiss banner"
          aria-label="Dismiss notice"
          style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
