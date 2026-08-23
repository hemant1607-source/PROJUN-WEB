import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
  Globe2,
  Lock
} from 'lucide-react';
import { AppLogo } from '../common/AppLogo';

interface LoginPageProps {
  onSuccess: (role: UserRole) => void;
  onGoToRegister: () => void;
  onGoToForgotPassword: () => void;
  onExploreWebsite?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSuccess,
  onGoToRegister,
  onGoToForgotPassword,
  onExploreWebsite
}) => {
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim() || !password) {
      setError('Please enter both your username/mobile and password.');
      return;
    }

    setIsSubmitting(true);
    const result = login(identifier.trim(), password);
    setIsSubmitting(false);

    if (result.success && result.user) {
      onSuccess(result.user.role);
    } else {
      setError(result.error || 'Authentication failed. Please check credentials or create an account.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '1020px', padding: 'var(--space-8) var(--space-4)', minHeight: 'calc(100vh - 160px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--space-8)',
          padding: 'var(--space-8)',
          width: '100%',
          border: '1px solid rgba(99, 102, 241, 0.25)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)'
        }}
      >
        {/* Left Side: Brand & Multi-Device Sovereign Guarantee (PC view / Top on Mobile) */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 'var(--space-6)' }}>
          <div>
            <div style={{ display: 'inline-block', marginBottom: 'var(--space-3)' }}>
              <AppLogo
                size={64}
                className="cute-mascot-img"
                borderRadius="16px"
                style={{
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  boxShadow: '0 8px 24px rgba(99, 102, 241, 0.45)'
                }}
              />
            </div>
            <h1 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800, letterSpacing: '-0.03em', color: '#ffffff' }}>
              PROJUN
            </h1>
            <p style={{ color: '#38bdf8', fontSize: '0.88rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '2px' }}>
              PLAY. REMEMBER. CONNECT.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-4)', lineHeight: 1.6, fontSize: '0.95rem' }}>
              A sovereign, non-diagnostic cognitive wellness platform tailored for senior citizens, supportive family mentors, and accredited healthcare practitioners.
            </p>
          </div>

          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(99, 102, 241, 0.15)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Globe2 size={16} color="#38bdf8" />
              <span className="text-xs" style={{ color: '#a5b4fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Cloud Database & Multi-Device Sync:
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>
              Accounts registered on any mobile browser or PC with international mobile numbers are instantly recognized globally.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.8rem', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="#34d399" />
              <span>Universal Database • Encrypted Session</span>
            </div>
            {onExploreWebsite && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onExploreWebsite}
                style={{ fontSize: '0.82rem', padding: 0, color: 'var(--primary)', fontWeight: 700 }}
              >
                Explore Website →
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: 'calc(1.5rem * var(--font-scale))', fontWeight: 800, marginBottom: '4px', color: '#ffffff' }}>
            Sign in to your account
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--space-6)' }}>
            Enter your username or international registered mobile number.
          </p>

          {error && (
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid var(--danger)',
                color: '#fca5a5',
                padding: 'var(--space-3)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.88rem',
                marginBottom: 'var(--space-4)'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                Username or Registered Mobile Number
              </label>
              <input
                type="text"
                placeholder="e.g. username or +91 9876543210 / +1 5551234567"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                required
                autoFocus
              />
              <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '4px' }}>
                Supports all country mobile formats and usernames.
              </span>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Password
                </label>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={onGoToForgotPassword}
                  style={{ color: '#38bdf8', fontSize: '0.82rem', padding: 0, fontWeight: 600 }}
                >
                  Forgot Password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your account password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer'
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-hero"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              <span>{isSubmitting ? 'SIGNING IN...' : 'LOG IN'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Don&apos;t have an account?{' '}
              <button
                className="btn btn-ghost"
                onClick={onGoToRegister}
                style={{ color: '#38bdf8', fontWeight: 700, padding: 0 }}
              >
                Create Account →
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
