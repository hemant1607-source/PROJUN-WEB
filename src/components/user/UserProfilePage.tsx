import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { storageService } from '../../services/storageService';
import {
  User as UserIcon,
  Shield,
  Phone,
  Heart,
  Save,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Type,
  Sun,
  Moon,
  Sparkles,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { AppLogo } from '../common/AppLogo';

interface UserProfilePageProps {
  onBack: () => void;
}

const AVATARS = [
  '👴', '👵', '🧑‍🦳', '🧓', '🤝', '🩺', '🌸', '🦚', '🌻', '🧘‍♂️', '🍵', '🌟'
];

export const UserProfilePage: React.FC<UserProfilePageProps> = ({ onBack }) => {
  const { currentUser, role, updateProfile, logout } = useAuth();
  const {
    settings,
    setTextSize,
    toggleHighContrast,
    toggleSoundEffects,
    toggleVoiceNarration,
    playSound
  } = useAccessibility();

  // Profile Form States
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [preferredName, setPreferredName] = useState(currentUser?.preferredName || '');
  const [mobileNumber, setMobileNumber] = useState(currentUser?.mobileNumber || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [avatar, setAvatar] = useState(currentUser?.avatar || (role === 'ELDERLY_USER' ? '👴' : role === 'CAREGIVER' ? '🤝' : role === 'DOCTOR' ? '🩺' : '🛡️'));
  
  // Emergency Contact (Senior Profile)
  const [emergencyName, setEmergencyName] = useState(() => {
    if (currentUser?.role === 'ELDERLY_USER') {
      const prof = storageService.getElderlyProfile(currentUser.id);
      return prof.emergencyContact?.name || 'Family Mentor Support';
    }
    return '';
  });
  const [emergencyPhone, setEmergencyPhone] = useState(() => {
    if (currentUser?.role === 'ELDERLY_USER') {
      const prof = storageService.getElderlyProfile(currentUser.id);
      return prof.emergencyContact?.phone || '+91 98765 43210';
    }
    return '';
  });
  const [emergencyRelationship, setEmergencyRelationship] = useState(() => {
    if (currentUser?.role === 'ELDERLY_USER') {
      const prof = storageService.getElderlyProfile(currentUser.id);
      return prof.emergencyContact?.relationship || 'Family Mentor';
    }
    return '';
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password change modal / states
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPass, setShowNewPass] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedSuccess(false);

    if (!fullName.trim()) {
      setError('Full Name is required.');
      return;
    }

    const res = updateProfile({
      fullName: fullName.trim(),
      preferredName: preferredName.trim() || undefined,
      mobileNumber: mobileNumber.trim(),
      email: email.trim() || undefined,
      avatar
    });

    if (res.success) {
      if (currentUser?.role === 'ELDERLY_USER') {
        const prof = storageService.getElderlyProfile(currentUser.id);
        if (prof) {
          prof.emergencyContact = {
            name: emergencyName.trim() || 'Family Support',
            relationship: emergencyRelationship.trim() || 'Primary Contact',
            phone: emergencyPhone.trim() || mobileNumber
          };
          storageService.saveElderlyProfile(prof);
        }
      }
      setSavedSuccess(true);
      playSound('success');
      setTimeout(() => setSavedSuccess(false), 3500);
    } else {
      setError(res.error || 'Failed to update profile.');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPasswordSuccess(false);

    if (!currentUser) return;

    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError('New passwords do not match.');
      return;
    }

    // Verify current credentials
    const check = storageService.verifyCredentials(currentUser.username, currentPassword);
    if (!check.success) {
      setError('Incorrect current password.');
      return;
    }

    // Direct password reset
    const otpRes = storageService.generatePasswordResetOTP(currentUser.username);
    if (otpRes.otp) {
      const resetRes = storageService.resetPasswordWithOTP(currentUser.username, otpRes.otp, newPassword);
      if (resetRes.success) {
        setPasswordSuccess(true);
        playSound('success');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        setTimeout(() => {
          setPasswordSuccess(false);
          setShowPasswordChange(false);
        }, 2500);
      } else {
        setError(resetRes.error || 'Failed to update password.');
      }
    } else {
      setError('Could not process password change.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '880px', padding: 'var(--space-8) var(--space-4)' }}>
      
      {/* Header & Back Button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={logout}
            style={{ color: '#f87171', borderColor: 'rgba(248, 113, 113, 0.4)', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="card" style={{ padding: 'var(--space-8)', border: '1px solid rgba(99, 102, 241, 0.25)', marginBottom: 'var(--space-8)' }}>
        
        {/* Banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)', marginBottom: 'var(--space-8)', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '24px',
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              border: '2px solid rgba(99, 102, 241, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              boxShadow: '0 8px 24px rgba(99, 102, 241, 0.25)'
            }}
          >
            {avatar}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h1 style={{ fontSize: 'calc(1.8rem * var(--font-scale))', fontWeight: 800 }}>
                {currentUser?.fullName || 'User Profile'}
              </h1>
              <span
                style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.15)',
                  border: '1px solid #38bdf8',
                  color: '#38bdf8',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              >
                {role?.replace('_', ' ')}
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              @{currentUser?.username} • Member since {currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '2026'}
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div
            style={{
              backgroundColor: 'rgba(52, 211, 153, 0.15)',
              border: '1px solid #34d399',
              color: '#34d399',
              padding: 'var(--space-3) var(--space-4)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              marginBottom: 'var(--space-6)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={18} />
            <span>Profile details saved successfully!</span>
          </div>
        )}

        {error && (
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid var(--danger)',
              color: '#fca5a5',
              padding: 'var(--space-3) var(--space-4)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.9rem',
              marginBottom: 'var(--space-6)'
            }}
          >
            {error}
          </div>
        )}

        {/* Profile Edit Form */}
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          
          {/* Avatar Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
              Choose Your Profile Icon / Mascot
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setAvatar(av)}
                  style={{
                    fontSize: '1.8rem',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    border: avatar === av ? '2px solid var(--primary)' : '1px solid rgba(255, 255, 255, 0.1)',
                    backgroundColor: avatar === av ? 'rgba(99, 102, 241, 0.25)' : 'rgba(15, 23, 42, 0.6)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                Full Name *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                Preferred Calling Name (e.g. Dad, Grandpa)
              </label>
              <input
                type="text"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                placeholder="What should PROJUN call you?"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                Unique Username (Immutable)
              </label>
              <input
                type="text"
                value={`@${currentUser?.username || ''}`}
                disabled
                style={{ opacity: 0.6, cursor: 'not-allowed' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                Registered Mobile Number *
              </label>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. user@example.com"
              />
            </div>
          </div>

          {/* Senior Emergency Contact Section */}
          {role === 'ELDERLY_USER' && (
            <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-4)' }}>
                <Heart size={18} color="#f87171" />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0 }}>
                  Emergency Contact & Mentor Details
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    placeholder="Caregiver / Doctor Name"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={emergencyRelationship}
                    onChange={(e) => setEmergencyRelationship(e.target.value)}
                    placeholder="e.g. Daughter, Family Mentor"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Emergency Helpline / Phone
                  </label>
                  <input
                    type="tel"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-5)' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowPasswordChange(!showPasswordChange)}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Lock size={16} />
              <span>Change Password</span>
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '160px' }}
            >
              <Save size={18} />
              <span>SAVE PROFILE</span>
            </button>
          </div>
        </form>

        {/* Change Password Inline Modal */}
        {showPasswordChange && (
          <div style={{ marginTop: 'var(--space-6)', backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 'var(--space-4)' }}>
              Change Your Account Password
            </h3>
            
            {passwordSuccess && (
              <div style={{ color: '#34d399', fontSize: '0.9rem', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} /> Password updated successfully!
              </div>
            )}

            <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                  Current Password *
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                    New Password * (Min 8 chars)
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showNewPass ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New strong password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPass(!showNewPass)}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                    >
                      {showNewPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                    Confirm New Password *
                  </label>
                  <input
                    type={showNewPass ? 'text' : 'password'}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowPasswordChange(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* Accessibility & Experience Controls Card */}
      <div className="card" style={{ padding: 'var(--space-8)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={20} color="#38bdf8" />
          <span>Accessibility & Sensory Preferences</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-5)' }}>
          {/* Text Size */}
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Type size={18} color="var(--primary)" />
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Text Size & Scale</span>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['normal', 'large', 'extra-large'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`btn ${settings.textSize === sz ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    setTextSize(sz);
                    playSound('tap');
                  }}
                  style={{ flex: 1, fontSize: '0.8rem', padding: '6px 8px', minHeight: 'auto' }}
                >
                  {sz === 'normal' ? 'Normal' : sz === 'large' ? 'Large' : 'XL'}
                </button>
              ))}
            </div>
          </div>

          {/* Sound Effects */}
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {settings.soundEffects ? <Volume2 size={18} color="#34d399" /> : <VolumeX size={18} color="#f87171" />}
              <div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Audio Chimes</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Positive chime feedback</span>
              </div>
            </div>
            <button
              type="button"
              className={`btn ${settings.soundEffects ? 'btn-primary' : 'btn-outline'}`}
              onClick={toggleSoundEffects}
              style={{ fontSize: '0.78rem', padding: '6px 12px', minHeight: 'auto' }}
            >
              {settings.soundEffects ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* High Contrast */}
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sun size={18} color="#fbbf24" />
              <div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>High Contrast</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Ultra-clear tactile borders</span>
              </div>
            </div>
            <button
              type="button"
              className={`btn ${settings.highContrast ? 'btn-primary' : 'btn-outline'}`}
              onClick={toggleHighContrast}
              style={{ fontSize: '0.78rem', padding: '6px 12px', minHeight: 'auto' }}
            >
              {settings.highContrast ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Voice Narration */}
          <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} color="#a855f7" />
              <div>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Voice Guidance</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Spoken activity instructions</span>
              </div>
            </div>
            <button
              type="button"
              className={`btn ${settings.voiceNarration ? 'btn-primary' : 'btn-outline'}`}
              onClick={toggleVoiceNarration}
              style={{ fontSize: '0.78rem', padding: '6px 12px', minHeight: 'auto' }}
            >
              {settings.voiceNarration ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
