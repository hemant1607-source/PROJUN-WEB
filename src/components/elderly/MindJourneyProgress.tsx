import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Flame,
  Award,
  Sparkles,
  TrendingUp,
  Brain,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  Zap,
  Target,
  Smile,
  Star
} from 'lucide-react';
import { MindJourneyStage, CognitiveDomain } from '../../types';
import { CuteMascot } from '../common/CuteMascot';
import { ScrollReveal } from '../common/ScrollReveal';

export const MindJourneyProgress: React.FC = () => {
  const { elderlyProfile, domainScores, pastSessions } = useAppData();
  const { playSound } = useAccessibility();

  const stages: { stage: MindJourneyStage; title: string; desc: string; icon: string; minScore: number }[] = [
    { stage: 'BEGINNING', title: 'Step 1: Awakening', desc: 'Establishing daily habit & baseline', icon: '🌱', minScore: 0 },
    { stage: 'EXPLORING', title: 'Step 2: Exploring', desc: 'Discovering 22 memory & logic activities', icon: '🧭', minScore: 40 },
    { stage: 'PRACTICING', title: 'Step 3: Practicing', desc: 'Building daily cognitive rhythm', icon: '⚡', minScore: 60 },
    { stage: 'BUILDING', title: 'Step 4: Building', desc: 'Strengthening neural connections', icon: '🏛️', minScore: 75 },
    { stage: 'GROWING', title: 'Step 5: Flourishing', desc: 'Sustained focus & working memory', icon: '🌳', minScore: 85 },
    { stage: 'CONNECTING', title: 'Step 6: Master Mind', desc: 'Harmonious holistic agility', icon: '👑', minScore: 95 }
  ];

  const getDomainColor = (domain: CognitiveDomain) => {
    switch (domain) {
      case 'memory': return '#a855f7';
      case 'attention': return '#6366f1';
      case 'pattern': return '#06b6d4';
      case 'language': return '#3b82f6';
      case 'speed': return '#10b981';
      case 'executive': return '#ec4899';
      default: return '#6366f1';
    }
  };

  return (
    <div className="container" style={{ maxWidth: '980px', display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Cute Animated Hero Card */}
      <ScrollReveal>
        <div
          className="card cute-mascot-card"
          style={{
            padding: 'var(--space-8)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-6)'
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-2)' }}>
              <span className="badge badge-primary" style={{ fontSize: '0.8rem' }}>
                🌟 Stage: {elderlyProfile.mindJourneyStage}
              </span>
              <span className="badge badge-warning" style={{ fontSize: '0.8rem' }}>
                🔥 {elderlyProfile.streakDays} Day Streak
              </span>
            </div>

            <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
              Your Mind Journey
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.05rem * var(--font-scale))', marginTop: '6px', lineHeight: 1.6 }}>
              {elderlyProfile.streakDays} Days Consistent • {pastSessions.length} Brain Exercises Completed
            </p>

            {/* Mind Journey Progress Bar */}
            <div style={{ marginTop: 'var(--space-5)', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.92rem' }}>Stage Completion Progress</span>
                <span style={{ color: '#38bdf8', fontWeight: 800, fontSize: '1.4rem' }}>{elderlyProfile.mindJourneyProgress}%</span>
              </div>
              <div className="projun-progress-track" style={{ height: '12px' }}>
                <div
                  className="projun-progress-fill"
                  style={{
                    width: `${elderlyProfile.mindJourneyProgress}%`
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{ margin: '0 auto' }}>
            <CuteMascot
              size={130}
              message="You are doing wonderfully!"
              subMessage="Every day of play keeps your mind bright and happy! 🌸"
              interactive={true}
            />
          </div>
        </div>
      </ScrollReveal>

      {/* 6 Milestone Journey Steps */}
      <div>
        <ScrollReveal delay={100}>
          <h2 style={{ fontSize: 'calc(1.4rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="var(--primary)" />
            6 Milestone Stages of Mind Agility
          </h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
          {stages.map((st, idx) => {
            const isCurrent = elderlyProfile.mindJourneyStage === st.stage;
            const isCompleted = idx < stages.findIndex((s) => s.stage === elderlyProfile.mindJourneyStage);

            return (
              <ScrollReveal key={st.stage} delay={150 + idx * 80}>
                <div
                  className="card cute-game-card"
                  style={{
                    padding: 'var(--space-5)',
                    border: isCurrent ? '2px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: isCurrent ? '0 0 25px rgba(56, 189, 248, 0.35)' : undefined,
                    height: '100%'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                    <span style={{ fontSize: '2.5rem', lineHeight: 1 }}>{st.icon}</span>
                    {isCurrent && <span className="badge badge-cyan">Current Stage</span>}
                    {isCompleted && <span className="badge badge-success">Completed ✓</span>}
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>{st.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px', lineHeight: 1.5 }}>
                    {st.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* 6 Cognitive Radar Scores */}
      <div>
        <ScrollReveal delay={200}>
          <h2 style={{ fontSize: 'calc(1.4rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Brain size={20} color="#a855f7" />
            6 Cognitive Skill Domains
          </h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
          {domainScores.map((ds, idx) => (
            <ScrollReveal key={ds.domain} delay={250 + idx * 80}>
              <div
                className="card"
                style={{
                  padding: 'var(--space-5)',
                  borderTop: `4px solid ${getDomainColor(ds.domain)}`,
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h4 style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>{ds.name}</h4>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: getDomainColor(ds.domain) }}>{ds.currentScore}%</span>
                </div>
                <div className="projun-progress-track" style={{ height: '8px' }}>
                  <div
                    className="projun-progress-fill"
                    style={{
                      width: `${ds.currentScore}%`,
                      backgroundColor: getDomainColor(ds.domain)
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>{pastSessions.filter((s) => s.domain === ds.domain).length} Workouts Played</span>
                  <span style={{ color: ds.trend === 'improving' ? '#34d399' : 'var(--text-secondary)' }}>
                    {ds.trend === 'improving' ? '↑ Improving' : '→ Consistent'}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};
