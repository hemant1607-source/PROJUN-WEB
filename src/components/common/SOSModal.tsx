import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Phone, AlertCircle, Heart, ShieldAlert, X, Check, Stethoscope } from 'lucide-react';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SOSModal: React.FC<SOSModalProps> = ({ isOpen, onClose }) => {
  const { elderlyProfile, patientMentorConnections } = useAppData();
  const { playSound, speak } = useAccessibility();
  const [confirmedCall, setConfirmedCall] = useState<string | null>(null);

  if (!isOpen) return null;

  const activeMentors = patientMentorConnections.filter((c) => c.status === 'ACCEPTED');
  const mentor = activeMentors[0];

  const handleCall = (target: string, name: string, phone: string) => {
    playSound('tap');
    setConfirmedCall(`Connecting to ${name} (${phone})...`);
    speak(`Connecting to ${name}. Please stay calm.`);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-container"
        style={{ maxWidth: '520px', border: '2px solid var(--danger)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ backgroundColor: 'var(--danger-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: '1.8rem' }}>🚨</span>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', color: '#f87171' }}>
                Emergency & Help Support
              </h2>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Who would you like to reach right now?
              </span>
            </div>
          </div>
          <button className="btn btn-outline btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {confirmedCall && (
            <div
              style={{
                backgroundColor: 'var(--success-light)',
                border: '1px solid var(--success)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-3)',
                color: '#34d399',
                fontWeight: 700,
                textAlign: 'center'
              }}
            >
              ✓ {confirmedCall}
            </div>
          )}

          {/* Connected Support Mentor */}
          {mentor && (
            <button
              className="btn btn-outline"
              onClick={() => handleCall('mentor', mentor.mentorName, '+91 98765 43210')}
              style={{
                padding: 'var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid var(--primary)',
                backgroundColor: 'var(--primary-surface)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ fontSize: '1.8rem' }}>❤️</div>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: 'calc(1.1rem * var(--font-scale))' }}>Call Connected Mentor</h3>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {mentor.mentorName} ({mentor.relationship})
                  </p>
                </div>
              </div>
              <Phone size={22} color="var(--primary)" />
            </button>
          )}

          {/* Emergency Family Contact */}
          <button
            className="btn btn-outline"
            onClick={() => handleCall('family', elderlyProfile.emergencyContact.name, elderlyProfile.emergencyContact.phone)}
            style={{
              padding: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid var(--border)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div style={{ fontSize: '1.8rem' }}>👨‍👩‍👧</div>
              <div style={{ textAlign: 'left' }}>
                <h3 style={{ fontSize: 'calc(1.1rem * var(--font-scale))' }}>Emergency Family Contact</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {elderlyProfile.emergencyContact.name} ({elderlyProfile.emergencyContact.phone})
                </p>
              </div>
            </div>
            <Phone size={22} color="#38bdf8" />
          </button>

          {/* National Ambulance / Helpline */}
          <button
            className="btn btn-outline"
            onClick={() => handleCall('emergency', 'Medical Emergency Ambulance', '112 / 108')}
            style={{
              padding: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid var(--danger)',
              backgroundColor: 'var(--danger-light)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div style={{ fontSize: '1.8rem' }}>🚑</div>
              <div style={{ textAlign: 'left' }}>
                <h3 style={{ fontSize: 'calc(1.1rem * var(--font-scale))', color: '#f87171' }}>
                  National Emergency Services (112 / 108)
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  24/7 Medical & Emergency Assistance
                </p>
              </div>
            </div>
            <Phone size={22} color="#f87171" />
          </button>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} style={{ width: '100%' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
