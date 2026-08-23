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
  Smartphone,
  Send,
  Lock
} from 'lucide-react';
import { AppLogo } from '../common/AppLogo';
import { CountryPhoneInput } from '../common/CountryPhoneInput';
import { CountryPhoneData } from '../../data/countryPhoneCodes';

interface ForgotPasswordPageProps {
  onGoToLogin: () => void;
}

type ResetStep = 'IDENTIFIER' | 'OTP' | 'NEW_PASSWORD' | 'SUCCESS';
type RecoveryMethod = 'MOBILE' | 'USERNAME';

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onGoToLogin }) => {
  const { generateResetOTP, verifyResetOTP, resetPassword } = useAuth();

  const [step, setStep] = useState<ResetStep>('IDENTIFIER');
  const [recoveryMethod, setRecoveryMethod] = useState<RecoveryMethod>('MOBILE');
  const [identifier, setIdentifier] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [isMobileValid, setIsMobileValid] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryPhoneData | null>(null);
  
  const [maskedPhone, setMaskedPhone] = useState('');
  const [otpInput, setOtpInput] = useState('');
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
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

  // Step 1: Send Real SMS OTP
  const handleRequestOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const targetIdentifier = recoveryMethod === 'MOBILE' ? mobileNumber.trim() : identifier.trim();

    if (!targetIdentifier) {
      setError(recoveryMethod === 'MOBILE' ? 'Please enter your registered mobile number.' : 'Please enter your registered username.');
      return;
    }

    if (recoveryMethod === 'MOBILE' && !isMobileValid) {
      setError('Please enter a valid mobile number for the selected country.');
      return;
    }

    setIsSubmitting(true);
    const result = generateResetOTP(targetIdentifier);
    setIsSubmitting(false);

    if (result.success) {
      setMaskedPhone(result.maskedTarget || targetIdentifier);
      setSuccessMessage(result.message || 'SMS OTP dispatched successfully to your phone.');
      setResendTimer(60);
      setCanResend(false);
      setStep('OTP');
    } else {
      setError(result.error || 'Account not found. Please verify details or create an account.');
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otpInput.trim().length !== 6) {
      setError('Please enter the full 6-digit numeric OTP code received on your phone.');
      return;
    }

    const targetIdentifier = recoveryMethod === 'MOBILE' ? mobileNumber.trim() : identifier.trim();

    setIsSubmitting(true);
    const result = verifyResetOTP(targetIdentifier, otpInput.trim());
    setIsSubmitting(false);

    if (result.success) {
      setStep('NEW_PASSWORD');
    } else {
      setError(result.error || 'Invalid OTP code. Please check your SMS and try again.');
    }
  };

  // Resend OTP via SMS
  const handleResendOTP = () => {
    if (!canResend) return;
    setError(null);
    const targetIdentifier = recoveryMethod === 'MOBILE' ? mobileNumber.trim() : identifier.trim();
    
    const result = generateResetOTP(targetIdentifier);
    if (result.success) {
      setResendTimer(60);
      setCanResend(false);
      setOtpInput('');
      setSuccessMessage(result.message || 'A fresh SMS OTP has been sent to your phone.');
    } else {
      setError(result.error || 'Failed to resend SMS OTP.');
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

    const targetIdentifier = recoveryMethod === 'MOBILE' ? mobileNumber.trim() : identifier.trim();

    setIsSubmitting(true);
    const result = resetPassword(targetIdentifier, otpInput.trim(), newPassword);
    setIsSubmitting(false);

    if (result.success) {
      setStep('SUCCESS');
    } else {
      setError(result.error || 'Failed to reset password.');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '580px', padding: 'var(--space-8) var(--space-4)', minHeight: 'calc(100vh - 160px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', padding: 'var(--space-8)', border: '1px solid rgba(99, 102, 241, 0.25)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)' }}>
        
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
            {step === 'IDENTIFIER' && 'Reset Password'}
            {step === 'OTP' && 'Verify Phone SMS OTP'}
            {step === 'NEW_PASSWORD' && 'Set New Password'}
            {step === 'SUCCESS' && 'Password Reset Complete!'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(0.9rem * var(--font-scale))', marginTop: '4px' }}>
            {step === 'IDENTIFIER' && 'Recover your account with international mobile SMS verification'}
            {step === 'OTP' && `Enter the 6-digit security code delivered to ${maskedPhone}`}
            {step === 'NEW_PASSWORD' && 'Create a strong new password for your account'}
            {step === 'SUCCESS' && 'Your credentials have been securely updated across all devices.'}
          </p>
        </div>

        {/* Success Alert */}
        {successMessage && step === 'OTP' && (
          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid #10b981',
              color: '#6ee7b7',
              padding: 'var(--space-3) var(--space-4)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.88rem',
              marginBottom: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <Smartphone size={20} color="#10b981" />
            <div>
              <strong style={{ display: 'block', color: '#ffffff' }}>SMS Code Dispatched</strong>
              <span>{successMessage}</span>
            </div>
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

        {/* STEP 1: Enter Identifier / Phone */}
        {step === 'IDENTIFIER' && (
          <div>
            {/* Tab switch between Mobile Number and Username */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                backgroundColor: 'rgba(15, 23, 42, 0.7)',
                padding: '4px',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--space-5)',
                border: '1px solid var(--border)'
              }}
            >
              <button
                type="button"
                className={`btn ${recoveryMethod === 'MOBILE' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setRecoveryMethod('MOBILE')}
                style={{ fontSize: '0.85rem', padding: '8px 12px' }}
              >
                <Smartphone size={16} />
                <span>Mobile Number</span>
              </button>
              <button
                type="button"
                className={`btn ${recoveryMethod === 'USERNAME' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setRecoveryMethod('USERNAME')}
                style={{ fontSize: '0.85rem', padding: '8px 12px' }}
              >
                <KeyRound size={16} />
                <span>Username</span>
              </button>
            </div>

            <form onSubmit={handleRequestOTP} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {recoveryMethod === 'MOBILE' ? (
                <div>
                  <CountryPhoneInput
                    id="reset-phone-input"
                    label="REGISTERED MOBILE NUMBER (ALL COUNTRIES)"
                    required
                    autoFocus
                    value={mobileNumber}
                    onChange={(full, valid, country) => {
                      setMobileNumber(full);
                      setIsMobileValid(valid);
                      setSelectedCountry(country);
                    }}
                  />
                </div>
              ) : (
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                    ACCOUNT USERNAME *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your PROJUN username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    autoComplete="username"
                    required
                    autoFocus
                  />
                  <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                    We will dispatch a secure SMS verification code to your registered mobile.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-hero"
                disabled={isSubmitting || (recoveryMethod === 'MOBILE' && !isMobileValid)}
                style={{ width: '100%', marginTop: 'var(--space-2)' }}
              >
                <Send size={18} />
                <span>{isSubmitting ? 'SENDING SMS...' : 'SEND SMS OTP TO PHONE'}</span>
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: Enter & Verify SMS OTP */}
        {step === 'OTP' && (
          <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                6-DIGIT SMS VERIFICATION CODE *
              </label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={6}
                pattern="[0-9]*"
                placeholder="• • • • • •"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                style={{
                  fontSize: '1.6rem',
                  letterSpacing: '0.4em',
                  textAlign: 'center',
                  fontWeight: 800,
                  padding: '14px',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)'
                }}
                required
                autoFocus
              />
              <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '6px', textAlign: 'center' }}>
                Please check your mobile phone messages for the 6-digit code.
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                Valid for 5 minutes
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
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#38bdf8', fontWeight: 700 }}>
                    <RefreshCw size={14} /> Resend SMS Code
                  </span>
                ) : (
                  <span>Resend in {resendTimer}s</span>
                )}
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-hero"
              disabled={isSubmitting || otpInput.length !== 6}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              <ShieldCheck size={18} />
              <span>{isSubmitting ? 'VERIFYING...' : 'VERIFY CODE & CONTINUE'}</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setStep('IDENTIFIER');
                setError(null);
                setSuccessMessage(null);
              }}
              style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}
            >
              ← Change Mobile Number / Username
            </button>
          </form>
        )}

        {/* STEP 3: Enter New Password */}
        {step === 'NEW_PASSWORD' && (
          <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>
                NEW PASSWORD *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 8 characters"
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
              <Lock size={18} />
              <span>{isSubmitting ? 'UPDATING...' : 'UPDATE PASSWORD'}</span>
            </button>
          </form>
        )}

        {/* STEP 4: Success Message */}
        {step === 'SUCCESS' && (
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'rgba(52, 211, 153, 0.15)', margin: '0 auto', border: '2px solid #34d399' }}>
              <CheckCircle2 size={38} color="#34d399" />
            </div>

            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px', color: '#ffffff' }}>
                Password Updated Successfully
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Your account password has been updated in the cloud database. You can now sign in with your new credentials on any mobile device or PC.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-hero"
              onClick={onGoToLogin}
              style={{ width: '100%' }}
            >
              <span>RETURN TO LOGIN</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Footer Navigation */}
        {step !== 'SUCCESS' && (
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-4)' }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onGoToLogin}
              style={{ color: '#38bdf8', fontSize: '0.88rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={16} />
              <span>Back to Login</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
