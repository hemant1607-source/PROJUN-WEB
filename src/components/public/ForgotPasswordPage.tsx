import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  KeyRound,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  RefreshCw,
  Smartphone
} from 'lucide-react';
import { AppLogo } from '../common/AppLogo';

interface ForgotPasswordPageProps {
  onGoToLogin: () => void;
}

type ResetStep = 'IDENTIFIER' | 'OTP' | 'NEW_PASSWORD' | 'SUCCESS';

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onGoToLogin }) => {
  const { generateResetOTP, verifyResetOTP, resetPassword } = useAuth();

  const [step, setStep] = useState<ResetStep>('IDENTIFIER');
  const [identifier, setIdentifier] = useState('');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [generatedOTP, setGeneratedOTP] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // OTP Countdown Timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 'OTP' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  // Step 1: Send OTP
  const handleRequestOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim()) {
      setError('Please enter your username or registered mobile number.');
      return;
    }

    setIsSubmitting(true);
    const result = generateResetOTP(identifier.trim());
    setIsSubmitting(false);

    if (result.success && result.otp) {
      setGeneratedOTP(result.otp);
      setMaskedPhone(result.maskedTarget || 'Registered Mobile');
      setResendTimer(60);
      setCanResend(false);
      setStep('OTP');
    } else {
      setError(result.error || 'Account not found. Please verify details.');
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otpInput.trim().length !== 6) {
      setError('Please enter the full 6-digit numeric OTP.');
      return;
    }

    setIsSubmitting(true);
    const result = verifyResetOTP(identifier.trim(), otpInput.trim());
    setIsSubmitting(false);

    if (result.success) {
      setStep('NEW_PASSWORD');
    } else {
      setError(result.error || 'Invalid OTP code.');
    }
  };

  // Resend OTP
  const handleResendOTP = () => {
    if (!canResend) return;
    setError(null);
    const result = generateResetOTP(identifier.trim());
    if (result.success && result.otp) {
      setGeneratedOTP(result.otp);
      setResendTimer(60);
      setCanResend(false);
      setOtpInput('');
    } else {
      setError(result.error || 'Failed to resend OTP.');
    }
  };

  // Step 3: Set New Password
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    const result = resetPassword(identifier.trim(), otpInput.trim(), newPassword);
    setIsSubmitting(false);

    if (result.success) {
      setStep('SUCCESS');
    } else {
      setError(result.error || 'Failed to reset password.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '540px', padding: 'var(--space-8) var(--space-4)', minHeight: 'calc(100vh - 160px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', padding: 'var(--space-8)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'inline-block', marginBottom: 'var(--space-2)' }}>
            <AppLogo
              size={60}
              className="cute-mascot-img"
              borderRadius="16px"
              style={{
                border: '1px solid rgba(99, 102, 241, 0.4)',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.45)'
              }}
            />
          </div>
          <h1 style={{ fontSize: 'calc(1.5rem * var(--font-scale))', fontWeight: 800 }}>
            {step === 'IDENTIFIER' && 'Forgot Password'}
            {step === 'OTP' && 'Verify 6-Digit OTP'}
            {step === 'NEW_PASSWORD' && 'Set New Password'}
            {step === 'SUCCESS' && 'Password Reset Complete!'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(0.88rem * var(--font-scale))', marginTop: '4px' }}>
            {step === 'IDENTIFIER' && 'Recover your PROJUN account with mobile OTP verification'}
            {step === 'OTP' && `Enter the 6-digit code sent to ${maskedPhone}`}
            {step === 'NEW_PASSWORD' && 'Create a strong, new password for your account'}
            {step === 'SUCCESS' && 'Your credentials have been securely updated.'}
          </p>
        </div>

        {/* Live OTP Notification Simulation Banner */}
        {step === 'OTP' && generatedOTP && (
          <div
            style={{
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-3) var(--space-4)',
              marginBottom: 'var(--space-5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Smartphone size={20} color="#38bdf8" />
              <div>
                <div style={{ fontSize: '0.78rem', color: '#7dd3fc', fontWeight: 700, textTransform: 'uppercase' }}>
                  SMS Gateway Verification OTP
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '0.15em', color: '#ffffff' }}>
                  {generatedOTP}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setOtpInput(generatedOTP)}
              style={{ fontSize: '0.78rem', padding: '4px 10px', minHeight: 'auto' }}
            >
              Auto-Fill
            </button>
          </div>
        )}

        {/* Error Alert */}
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

        {/* STEP 1: Enter Identifier */}
        {step === 'IDENTIFIER' && (
          <form onSubmit={handleRequestOTP} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                Username or Registered Mobile Number *
              </label>
              <input
                type="text"
                placeholder="e.g. your_username or +91 9876543210"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                required
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-hero"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              <KeyRound size={18} />
              <span>SEND 6-DIGIT OTP</span>
            </button>
          </form>
        )}

        {/* STEP 2: Enter & Verify OTP */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                6-Digit Security OTP Code *
              </label>
              <input
                type="text"
                maxLength={6}
                placeholder="• • • • • •"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, ''))}
                style={{
                  fontSize: '1.4rem',
                  letterSpacing: '0.35em',
                  textAlign: 'center',
                  fontWeight: 800
                }}
                required
                autoFocus
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                Code valid for 5 minutes
              </span>
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={!canResend}
                className="btn btn-ghost"
                style={{
                  padding: 0,
                  fontSize: '0.85rem',
                  color: canResend ? 'var(--primary)' : 'var(--text-muted)'
                }}
              >
                {canResend ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <RefreshCw size={14} /> Resend OTP
                  </span>
                ) : (
                  <span>Resend in {resendTimer}s</span>
                )}
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-hero"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              <ShieldCheck size={18} />
              <span>VERIFY OTP CODE</span>
            </button>
          </form>
        )}

        {/* STEP 3: Enter New Password */}
        {step === 'NEW_PASSWORD' && (
          <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                NEW PASSWORD * (Min. 8 characters)
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your new secure password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  autoFocus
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
                CONFIRM NEW PASSWORD *
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-hero"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              <CheckCircle2 size={18} />
              <span>UPDATE & SAVE PASSWORD</span>
            </button>
          </form>
        )}

        {/* STEP 4: Success */}
        {step === 'SUCCESS' && (
          <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'rgba(52, 211, 153, 0.15)',
                border: '2px solid #34d399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto var(--space-4)'
              }}
            >
              <CheckCircle2 size={36} color="#34d399" />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>
              Password Changed Successfully
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--space-6)' }}>
              Your account password has been updated. You can now log in to your account with your new credentials.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-hero"
              onClick={onGoToLogin}
              style={{ width: '100%' }}
            >
              <span>PROCEED TO SIGN IN</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Footer Link */}
        {step !== 'SUCCESS' && (
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onGoToLogin}
              style={{ color: 'var(--primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={16} />
              <span>Back to Sign In</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
