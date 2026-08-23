import React, { useState } from 'react';
import {
  BookOpen,
  User,
  Heart,
  Stethoscope,
  Shield,
  Gamepad2,
  Brain,
  Bell,
  Mic,
  AlertTriangle,
  FileText,
  Lock,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const UserGuidanceManual: React.FC<{ isOpen?: boolean; onClose?: () => void; isFullPage?: boolean }> = ({
  isOpen = true,
  onClose,
  isFullPage = false
}) => {
  const { playSound } = useAccessibility();
  const [activeTab, setActiveTab] = useState<'SENIOR' | 'CAREGIVER' | 'DOCTOR' | 'ADMIN'>('SENIOR');

  const content = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Header */}
      <div style={{ textAlign: isFullPage ? 'center' : 'left', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-4)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="badge badge-primary">
            <BookOpen size={13} />
            Comprehensive System Manual
          </span>
          <span className="badge badge-cyan">
            User Guidance & Protocol
          </span>
        </div>
        <h2 style={{ fontSize: isFullPage ? 'calc(2.2rem * var(--font-scale))' : '1.5rem', fontWeight: 800 }}>
          User Guidance & Operational Manual
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
          Step-by-step instructions, cognitive exercise protocols, safety guidelines, and multi-role workflows.
        </p>
      </div>

      {/* Role Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
        <button
          className={`btn ${activeTab === 'SENIOR' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => {
            playSound('tap');
            setActiveTab('SENIOR');
          }}
          style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
        >
          <span>👴 Senior Citizen Guide</span>
        </button>

        <button
          className={`btn ${activeTab === 'CAREGIVER' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => {
            playSound('tap');
            setActiveTab('CAREGIVER');
          }}
          style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
        >
          <span>🤝 Family Mentor Guide</span>
        </button>

        <button
          className={`btn ${activeTab === 'DOCTOR' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => {
            playSound('tap');
            setActiveTab('DOCTOR');
          }}
          style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
        >
          <span>🩺 Specialist Manual</span>
        </button>

        <button
          className={`btn ${activeTab === 'ADMIN' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => {
            playSound('tap');
            setActiveTab('ADMIN');
          }}
          style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
        >
          <span>🛡️ Admin & Security</span>
        </button>
      </div>

      {/* Tab 1: Senior Citizen Guide */}
      {activeTab === 'SENIOR' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="card card-highlight" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gamepad2 size={20} color="var(--primary)" />
              1. Engaging with the 12 Cognitive Games
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              All 12 activities are scientifically tailored for zero stress and positive reinforcement. No timers induce pressure; each game rewards gentle participation.
            </p>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '10px', color: 'var(--text-primary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li><strong>Memory Match:</strong> Flip paired cards to find matches. Promotes visual recall.</li>
              <li><strong>Picture Recall:</strong> Study a calming scene for 10 seconds, then identify which elements were present.</li>
              <li><strong>Pattern Recognition & Harmonic Sequence:</strong> Watch the illuminated glowing pads and repeat the melodious pattern.</li>
              <li><strong>Number Garden:</strong> Count vibrant blossoms and solve gentle arithmetic.</li>
              <li><strong>Daily Routine Sequencing:</strong> Drag daily task steps into their logical chronological sequence.</li>
            </ul>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Brain size={20} color="#a855f7" />
              2. Mind Journey Progress & Streak
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Each activity session awards progress points toward your 6 Mind Journey stages (Beginning &rarr; Exploring &rarr; Practicing &rarr; Building &rarr; Growing &rarr; Connecting). Consistent daily activity builds your streak badge.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mic size={20} color="var(--accent-cyan)" />
              3. Voice Assistant & SOS Emergency Alarm
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Tap the microphone button to speak commands such as <em>&quot;Start Memory Game&quot;</em>, <em>&quot;Show My Reminders&quot;</em>, or <em>&quot;Open Music&quot;</em>. In case of urgent assistance, tap the red <strong>SOS</strong> button to alert your emergency contact.
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Family Mentor Guide */}
      {activeTab === 'CAREGIVER' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="card card-highlight" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={20} color="var(--primary)" />
              1. Connecting with Your Loved One
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Enter the exact <code>@username</code> of your loved one in the connection field. Once they accept your connection request, their daily participation metrics, reminders, and mood updates become securely visible in your Mentor Dashboard.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={20} color="#f59e0b" />
              2. Managing Daily Care Reminders & Routines
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Add medication, hydration, walk, and meal alarms. Reminders synchronize directly with your loved one&apos;s interface with large tactile checkboxes and audio chimes.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={20} color="#ef4444" />
              3. Understanding Cognitive Domain Analytics
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              The platform tracks 6 distinct cognitive domains (Visual Recall, Sustained Attention, Executive Logic, Processing Speed, Vocabulary, and Routine Planning). Trends indicate consistency, not clinical diagnostic verdicts.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Specialist Manual */}
      {activeTab === 'DOCTOR' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="card card-highlight" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Stethoscope size={20} color="var(--primary)" />
              1. Clinical Roster & Longitudinal Analytics
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Review longitudinal cognitive velocity, activity completion frequency, and reaction times over 30/60/90-day intervals. All data is non-diagnostic wellness intelligence intended to augment professional clinical judgment.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={20} color="var(--accent-cyan)" />
              2. Logging Clinical Notes & Care Recommendations
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Record consultation notes, behavioral observations, and medication regimen reminders that can be shared with authorized family caregivers upon patient consent.
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Admin & Security */}
      {activeTab === 'ADMIN' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="card card-highlight" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={20} color="var(--primary)" />
              1. Security Audit Logs & Access Control
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Every authentication event, connection handshake, authorization revocation, and data export is logged into an immutable audit trail with timestamp and role identity.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={20} color="var(--success)" />
              2. Doctor Accreditation & Medical Council Verification
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px', lineHeight: 1.6 }}>
              Healthcare specialists registering on the portal remain in <code>PENDING</code> status until verified by an administrator through their registration number.
            </p>
          </div>
        </div>
      )}
    </div>
  );

  if (isFullPage) {
    return (
      <div className="container" style={{ padding: 'var(--space-8) var(--space-4)', maxWidth: '960px' }}>
        {content}
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', maxHeight: '88vh' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>User Guidance Manual</h3>
          </div>
          {onClose && (
            <button className="btn btn-ghost" onClick={onClose} style={{ padding: '4px 8px' }}>
              ✕
            </button>
          )}
        </div>
        <div className="modal-body">{content}</div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
