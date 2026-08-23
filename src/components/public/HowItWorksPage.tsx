import React from 'react';
import { Play, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>Step-by-Step Workflow</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>How PROJUN Operates</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            A calm, predictable daily 4-step workflow designed for independence, reassurance, and joyful engagement.
          </p>
        </div>
      </ScrollReveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: '820px', margin: '0 auto', width: '100%' }}>
        <ScrollReveal delay={100}>
          <div className="card card-interactive" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', padding: 'var(--space-5)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', backgroundColor: 'rgba(99, 102, 241, 0.12)', padding: 'var(--space-2)', borderRadius: 'var(--radius-lg)', flexShrink: 0 }}>
              1️⃣
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>1. Morning Welcome & Mood Check-In</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.6, fontSize: '0.92rem' }}>
                The senior opens the app to a warm, personalized greeting. A gentle 1-tap mood check-in logs how they are feeling today.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="card card-interactive" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', padding: 'var(--space-5)', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', backgroundColor: 'rgba(6, 182, 212, 0.12)', padding: 'var(--space-2)', borderRadius: 'var(--radius-lg)', flexShrink: 0 }}>
              2️⃣
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>2. Today&apos;s 4-Minute Mind Journey</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.6, fontSize: '0.92rem' }}>
                The AI engine suggests a relaxing, zero-stress cognitive activity (e.g. Memory Match, Garden Calculation, or Routine Sequencing) tailored to their pace.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="card card-interactive" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', padding: 'var(--space-5)', border: '1px solid rgba(139, 92, 246, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', backgroundColor: 'rgba(139, 92, 246, 0.12)', padding: 'var(--space-2)', borderRadius: 'var(--radius-lg)', flexShrink: 0 }}>
              3️⃣
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>3. Reminiscence & Routine Reminders</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Reminders chime softly for afternoon walks and medications. The senior can browse family photos and listen to nostalgic Indian classical melodies.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="card card-interactive" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', padding: 'var(--space-5)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: 'var(--space-2)', borderRadius: 'var(--radius-lg)', flexShrink: 0 }}>
              4️⃣
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>4. Family & Healthcare Visibility</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Caregivers receive reassurance through engagement logs, while authorized physicians review longitudinal trends during periodic checkups.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
