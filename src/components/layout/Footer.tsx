import React from 'react';
import { ShieldCheck, Heart, Sparkles, BookOpen, Lock } from 'lucide-react';
import { AppLogo } from '../common/AppLogo';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer
      style={{
        backgroundColor: 'rgba(6, 9, 19, 0.9)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: 'var(--space-12) 0 var(--space-6) 0',
        marginTop: 'var(--space-12)',
        backdropFilter: 'blur(16px)'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-8)' }}>
          {/* Column 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              <AppLogo
                size={36}
                borderRadius="10px"
                style={{
                  border: '1px solid rgba(99, 102, 241, 0.4)'
                }}
              />
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                PROJUN
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Sovereign cognitive wellness, memory photo reminiscence, and patient-mentor companion platform.
            </p>
            <div style={{ marginTop: 'var(--space-3)' }}>
              <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                Smart India Hackathon 2024
              </span>
            </div>
          </div>

          {/* Column 2: Public Navigation */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 'var(--space-3)', color: '#ffffff' }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_LANDING')} style={{ justifyContent: 'flex-start', padding: 0 }}>Home</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_EXPLORE')} style={{ justifyContent: 'flex-start', padding: 0, color: '#38bdf8' }}>✨ Explore 22 Activities</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_USER_GUIDANCE')} style={{ justifyContent: 'flex-start', padding: 0 }}>User Guidance & Manual</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_ABOUT')} style={{ justifyContent: 'flex-start', padding: 0 }}>About PROJUN</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_FEATURES')} style={{ justifyContent: 'flex-start', padding: 0 }}>Core Features</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_HOW_IT_WORKS')} style={{ justifyContent: 'flex-start', padding: 0 }}>How It Works</button>
            </div>
          </div>

          {/* Column 3: Stakeholders */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 'var(--space-3)', color: '#ffffff' }}>Workspaces</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_FOR_FAMILIES')} style={{ justifyContent: 'flex-start', padding: 0 }}>For Family Mentors</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_FOR_DOCTORS')} style={{ justifyContent: 'flex-start', padding: 0 }}>Clinical Centers Directory</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_ACCESSIBILITY')} style={{ justifyContent: 'flex-start', padding: 0 }}>Accessibility Commitment</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_CONTACT')} style={{ justifyContent: 'flex-start', padding: 0 }}>Contact & Feedback</button>
            </div>
          </div>

          {/* Column 4: System Access */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 'var(--space-3)', color: '#ffffff' }}>Account Access</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_LOGIN')} style={{ justifyContent: 'flex-start', padding: 0 }}>Sign In to Portal</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_REGISTER')} style={{ justifyContent: 'flex-start', padding: 0 }}>Create Free Account</button>
              <button className="btn btn-ghost" onClick={() => onNavigate('PUBLIC_USER_GUIDANCE')} style={{ justifyContent: 'flex-start', padding: 0 }}>Operational Guides</button>
            </div>
          </div>
        </div>

        {/* Medical & Positioning Legal Disclaimer */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-5)', textAlign: 'center' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)', maxWidth: '820px', margin: '0 auto', lineHeight: 1.6 }}>
            <strong>Medical Non-Diagnostic Disclaimer:</strong> PROJUN is a cognitive engagement and supportive memory wellness companion. It does not provide medical diagnoses, clinical treatment, or predictive forecasting of neurological conditions. Please consult a licensed medical professional for all clinical healthcare decisions.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 'var(--space-3)' }}>
            © {new Date().getFullYear()} PROJUN Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
