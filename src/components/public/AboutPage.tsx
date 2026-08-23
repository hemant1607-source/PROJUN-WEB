import React from 'react';
import { Brain, Heart, Award, ShieldCheck, CheckCircle2, Sparkles, Cpu, Layers } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export const AboutPage: React.FC = () => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>About The Platform</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>About PROJUN</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            Play. Remember. Connect. A compassionate digital bridge connecting senior minds with loving family mentors and clinical care partners.
          </p>
        </div>
      </ScrollReveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
        <ScrollReveal delay={100}>
          <div className="card" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🇮🇳</div>
            <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800 }}>Smart India Hackathon Mission</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: 'var(--space-2)' }}>
              With over 140 million senior citizens across India and an increasing prevalence of mild cognitive impairment, families often face isolation and fragmented care. PROJUN was built to provide an accessible, dignified solution tailored to senior care and companion support.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="card" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🌸</div>
            <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800 }}>Senior-Centric Philosophy</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: 'var(--space-2)' }}>
              Technology must adapt to elders, not the other way around. PROJUN removes high-pressure timers, confusing popups, and clinical jargon. Every screen features comforting visuals, soothing classical Indian raags, and multimodal voice guidance.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={300}>
        <div className="card card-highlight" style={{ padding: 'var(--space-6)' }}>
          <h2 style={{ fontSize: 'calc(1.4rem * var(--font-scale))', marginBottom: 'var(--space-4)', fontWeight: 800 }}>
            Core Architectural Principles
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
              <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Zero-Frustration Calibration</h4>
                <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>Dynamically modulates difficulty to preserve dignity and build confidence.</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
              <CheckCircle2 size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Multimodal Accessibility</h4>
                <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>High-contrast mode, tactile audio chimes, voice commands, and 3 font scales.</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
              <CheckCircle2 size={20} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Sovereign Privacy</h4>
                <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>Strict consent verification, zero guest data leakage, and full revocation power.</p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
