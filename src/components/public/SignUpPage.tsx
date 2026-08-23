import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
  UserPlus,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AppLogo } from '../common/AppLogo';
import { CountryPhoneInput } from '../common/CountryPhoneInput';
import { CountryPhoneData } from '../../data/countryPhoneCodes';

interface SignUpPageProps {
  onSuccess: (role: UserRole) => void;
  onGoToLogin: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onSuccess, onGoToLogin }) => {
  const { register, checkUsernameAvailable } = useAuth();

  const [fullName, setFullName] = useState('');
  const [preferredName, setPreferredName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [isMobileValid, setIsMobileValid] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryPhoneData | null>(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('ELDERLY_USER');
  const [showPassword, setShowPassword] = useState(false);

  const [usernameStatus, setUsernameStatus] = useState<{ checked: boolean; available: boolean; message: string }>({
    checked: false,
    available: false,
    message: ''
  });

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live Unique Username Validation
  useEffect(() => {
    if (!username || username.trim().length === 0) {
      setUsernameStatus({ checked: false, available: false, message: '' });
      return;
    }

    const timer = setTimeout(() => {
      const res = checkUsernameAvailable(username);
      if (res.available) {
        setUsernameStatus({ checked: true, available: true, message: '✓ Username is available' });
      } else {
        setUsernameStatus({ checked: true, available: false, message: `✕ ${res.error || 'Username is unavailable'}` });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [username, checkUsernameAvailable]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!usernameStatus.available) {
      setError(usernameStatus.message || 'Please choose an available username.');
      return;
    }

    if (!isMobileValid) {
      setError('Please enter a valid mobile number for the selected country.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    const result = register({
      fullName: fullName.trim(),
      preferredName: preferredName.trim() || undefined,
      username: username.trim(),
      mobileNumber: mobileNumber.trim(),
      password,
      role
    });

    setIsSubmitting(false);
    if (result.success && result.user) {
      onSuccess(result.user.role);
    } else {
      setError(result.error || 'Failed to create account.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '640px', padding: 'var(--space-8) var(--space-4)', minHeight: 'calc(100vh - 160px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', padding: 'var(--space-8)', border: '1px solid rgba(99, 102, 241, 0.25)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)' }}>
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'inline-block', marginBottom: 'var(--space-2)' }}>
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
          <h1 style={{ fontSize: 'calc(1.6rem * var(--font-scale))', fontWeight: 800 }}>
            Create your PROJUN account
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(0.9rem * var(--font-scale))', marginTop: '4px' }}>
            Multi-device cognitive wellness with international mobile support
          </p>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid var(--danger)',
              color: '#fca5a5',
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.88rem',
              marginBottom: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* Full Name & Preferred Name in Responsive Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                FULL NAME *
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                PREFERRED CALLING NAME
              </label>
              <input
                type="text"
                placeholder="e.g. Grandma, Dad, Alex"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                autoComplete="nickname"
              />
            </div>
          </div>

          {/* Unique Username */}
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
              UNIQUE USERNAME *
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontWeight: 700 }}>
                @
              </span>
              <input
                type="text"
                placeholder="choose_a_unique_username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ paddingLeft: '32px' }}
                autoComplete="username"
                required
              />
            </div>
            {usernameStatus.checked && (
              <span
                style={{
                  fontSize: '0.8rem',
                  marginTop: '4px',
                  display: 'block',
                  fontWeight: 600,
                  color: usernameStatus.available ? 'var(--success)' : 'var(--danger)'
                }}
              >
                {usernameStatus.message}
              </span>
            )}
          </div>

          {/* International Mobile Number with Country Picker */}
          <div>
            <CountryPhoneInput
              id="signup-mobile-input"
              label="MOBILE NUMBER (ALL COUNTRIES SUPPORTED)"
              required
              value={mobileNumber}
              onChange={(full, valid, country) => {
                setMobileNumber(full);
                setIsMobileValid(valid);
                setSelectedCountry(country);
              }}
            />
          </div>

          {/* Account Role Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
              ACCOUNT ROLE *
            </label>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
              <option value="ELDERLY_USER">👴 Senior Citizen / Patient</option>
              <option value="CAREGIVER">🤝 Family Mentor / Caregiver</option>
              <option value="DOCTOR">🩺 Healthcare Professional (Specialist)</option>
            </select>
          </div>

          {/* Passwords in Responsive Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                PASSWORD * (Min. 8 chars)
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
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

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                CONFIRM PASSWORD *
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="btn btn-primary btn-hero"
            disabled={isSubmitting || !isMobileValid || (usernameStatus.checked && !usernameStatus.available)}
            style={{ width: '100%', marginTop: 'var(--space-2)' }}
          >
            <UserPlus size={18} />
            <span>{isSubmitting ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT & ENTER'}</span>
          </button>
        </form>

        {/* Footer */}
        <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Already have an account?{' '}
            <button
              className="btn btn-ghost"
              onClick={onGoToLogin}
              style={{ color: '#38bdf8', fontWeight: 700, padding: 0 }}
            >
              Sign In here →
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
