import React from 'react';
import { Eye, Volume2, Type, Sparkles, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ScrollReveal } from '../common/ScrollReveal';

export const AccessibilityPage: React.FC = () => {
  const { settings, setTextSize, toggleHighContrast, toggleVoiceNarration, toggleSoundEffects } = useAccessibility();

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>WCAG AAA Standards</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>Universal Accessibility Commitment</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            PROJUN is built from the ground up for senior comfort, motor tremor tolerance, vision clarity, and cognitive ease.
          </p>
        </div>
      </ScrollReveal>

      {/* Interactive Accessibility Customizer */}
      <ScrollReveal delay={100}>
        <div className="card card-highlight" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          <h3 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', marginBottom: 'var(--space-4)', fontWeight: 800 }}>
            Customize Your Real-Time Accessibility Preferences
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
            {/* Text Size */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <Type size={20} color="var(--primary)" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Font Scale Hierarchy</h4>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                Increase reading text size up to 140% across the entire platform.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <button className={`btn ${settings.textSize === 'normal' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTextSize('normal')}>100%</button>
                <button className={`btn ${settings.textSize === 'large' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTextSize('large')}>120%</button>
                <button className={`btn ${settings.textSize === 'extra-large' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTextSize('extra-large')}>140%</button>
              </div>
            </div>

            {/* High Contrast */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <Eye size={20} color="#38bdf8" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>High Contrast Mode</h4>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                Enhances text contrast ratio to &gt; 7:1 for enhanced visual clarity.
              </p>
              <button className={`btn ${settings.highContrast ? 'btn-primary' : 'btn-outline'}`} onClick={toggleHighContrast}>
                {settings.highContrast ? 'High Contrast ON' : 'Turn ON High Contrast'}
              </button>
            </div>

            {/* Voice Narration */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <Volume2 size={20} color="#a855f7" />
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Voice Narration</h4>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                Read game instructions and reminders aloud at a gentle 0.88x speed.
              </p>
              <button className={`btn ${settings.voiceNarration ? 'btn-primary' : 'btn-outline'}`} onClick={toggleVoiceNarration}>
                {settings.voiceNarration ? 'Voice Narration ON' : 'Turn ON Voice Narration'}
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
