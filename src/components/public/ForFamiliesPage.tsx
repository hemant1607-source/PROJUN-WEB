import React from 'react';
import { Heart, Bell, MessageSquare, Shield, CheckCircle2, Users, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export const ForFamiliesPage: React.FC = () => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>Family Mentor Workspace</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>Peace of Mind for Loved Ones & Caregivers</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.1rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            Stay connected with your senior family members, configure daily health habits, track cognitive streaks, and celebrate small victories every day.
          </p>
        </div>
      </ScrollReveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
        <ScrollReveal delay={100}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>💌</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Uplifting Messages & Memory Prompts</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Send encouraging notes, family reminiscence photos, and gentle audio greetings directly to your loved one&apos;s home screen to brighten their day.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🔔</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Gentle Routine & Habit Alerts</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Receive reassuring notifications when daily routines (hydration, morning walks, brain games) are completed, or timely alerts if an activity was missed.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="card card-interactive" style={{ padding: 'var(--space-6)', height: '100%', border: '1px solid rgba(139, 92, 246, 0.25)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-3)' }}>🗓️</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Collaborative Care Routines</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
              Set up daily medication schedules, tea time reminders, and afternoon memory sessions that sync with loud tactile chimes and audio narration.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
