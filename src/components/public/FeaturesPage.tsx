import React from 'react';
import { Brain, Heart, Stethoscope, Shield, Sparkles, Volume2, Calendar, Phone, Activity, Gamepad2, Layers, Cpu } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export const FeaturesPage: React.FC = () => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>Comprehensive Feature Suite</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>Engineered for Holistic Cognitive Wellness</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            Explore the tools powering senior brain stimulation, family reassurance, and clinical insights.
          </p>
        </div>
      </ScrollReveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
        <ScrollReveal delay={100}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🎮</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>12 Calibrated Cognitive Games</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Covering Memory Match, Picture Recall, Word Recall, Number Recall, Pattern Logic, Number Garden, Object Pairing, Harmonic Sequences, Attention Spotting, Category Sorting, Family Photos, and Daily Routines.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🌟</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Mind Journey Milestone Stages</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              6 milestone stages (Beginning, Exploring, Practicing, Building, Growing, Connecting) celebrating daily participation streaks rather than punitive scores.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(139, 92, 246, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>📸</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Memory & Photo Reminiscence</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Cherished photo albums with gentle episodic recall quizzes, loved-one relationship tags, and audio prompts for emotional grounding.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🔔</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Caregiver Reminder Engine</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Real-time daily medication reminders, hydration prompts, and morning walks with pleasant melodic audio chimes and completion logging.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🎙️</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Voice Assistant & Narration</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Full speech recognition for senior voice commands (&quot;Start today&apos;s activity&quot;, &quot;Show reminders&quot;) and clear text-to-speech narration.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🩺</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Clinical Specialist Portal</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Verified medical access to assigned patient rosters, clinical note documentation, appointment scheduling, and printable clinical summaries.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
