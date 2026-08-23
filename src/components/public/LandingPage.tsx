import React, { useState } from 'react';
import {
  Play,
  Heart,
  Brain,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  Users,
  Gamepad2,
  Lock,
  Calendar,
  Building,
  BookOpen,
  Volume2,
  Activity,
  Cpu,
  Layers
} from 'lucide-react';
import { UserRole } from '../../types';
import { InteractiveSynapseCanvas } from '../common/InteractiveSynapseCanvas';
import { ScrollReveal } from '../common/ScrollReveal';
import logoImg from '../../assets/logo.png';

interface LandingPageProps {
  onNavigateRole: (role: UserRole) => void;
  onNavigatePublic: (view: string) => void;
  onStartGameDirect: (gameType: any) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigatePublic,
  onNavigateRole
}) => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'MEMORY' | 'ATTENTION' | 'LOGIC'>('ALL');

  const gamesList = [
    { id: 'memory-match', name: 'Memory Match', icon: '🃏', category: 'MEMORY', domain: 'Visual Recall', desc: 'Flip and match paired cards.' },
    { id: 'picture-recall', name: 'Picture Recall', icon: '🖼️', category: 'MEMORY', domain: 'Scene Memory', desc: 'Observe a calming scene and recall details.' },
    { id: 'word-recall', name: 'Word Recall', icon: '📖', category: 'MEMORY', domain: 'Semantic Focus', desc: 'Remember category words and pairings.' },
    { id: 'number-recall', name: 'Number Recall', icon: '🔢', category: 'ATTENTION', domain: 'Working Digits', desc: 'Memorize sequential digit patterns.' },
    { id: 'pattern-recognition', name: 'Pattern Recognition', icon: '🧩', category: 'LOGIC', domain: 'Executive Logic', desc: 'Identify geometric and logical patterns.' },
    { id: 'simple-calculation', name: 'Number Garden', icon: '🌻', category: 'LOGIC', domain: 'Processing Speed', desc: 'Count radiant garden flowers and compute.' },
    { id: 'object-matching', name: 'Object Matching', icon: '🔍', category: 'MEMORY', domain: 'Everyday Objects', desc: 'Connect household items with their functions.' },
    { id: 'sequence-memory', name: 'Harmonic Sequence', icon: '🎶', category: 'ATTENTION', domain: 'Audio-Visual Recall', desc: 'Repeat glowing melodic tone sequences.' },
    { id: 'attention-challenge', name: 'Attention Challenge', icon: '🔎', category: 'ATTENTION', domain: 'Sustained Focus', desc: 'Spot subtle changes in dual scenes.' },
    { id: 'category-sorting', name: 'Category Basket Sorting', icon: '🧺', category: 'LOGIC', domain: 'Executive Sorting', desc: 'Sort fruits, books, and tools into baskets.' },
    { id: 'family-photo-recall', name: 'Family Reminiscence', icon: '📸', category: 'MEMORY', domain: 'Episodic Recall', desc: 'Explore cherished personal photos and prompts.' },
    { id: 'routine-sequencing', name: 'Routine Step Sequencing', icon: '📅', category: 'LOGIC', domain: 'Temporal Planning', desc: 'Order daily tasks from start to finish.' }
  ];

  const filteredGames = activeCategory === 'ALL'
    ? gamesList
    : gamesList.filter((g) => g.category === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', paddingBottom: 'var(--space-16)' }}>
      {/* Hero Section with Interactive Synapse Canvas */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'var(--space-12)',
          paddingBottom: 'var(--space-12)',
          overflow: 'hidden',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        {/* Ambient Canvas Background */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.65 }}>
          <InteractiveSynapseCanvas />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '960px' }}>
          <ScrollReveal animation="fade" delay={100}>
            {/* Cute Mascot in Hero with Floating Glow */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'inline-block', animation: 'cuteFloat 4.5s ease-in-out infinite' }}>
                <img
                  src={logoImg}
                  alt="PROJUN Mascot Logo"
                  style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '28px',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 16px 36px rgba(99, 102, 241, 0.6))',
                    border: '2px solid rgba(255, 255, 255, 0.15)'
                  }}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = './logo.png';
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span className="badge badge-primary" style={{ fontSize: '0.85rem', padding: '6px 16px' }}>
                <Sparkles size={14} className="sparkle-icon" />
                Smart India Hackathon 2024
              </span>
              <span className="badge badge-cyan" style={{ fontSize: '0.85rem', padding: '6px 16px' }}>
                <ShieldCheck size={14} />
                Strict Non-Diagnostic Wellness
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="up" delay={200}>
            <h1
              style={{
                fontSize: 'calc(3.5rem * var(--font-scale))',
                fontWeight: 800,
                lineHeight: 1.12,
                color: '#ffffff',
                letterSpacing: '-0.035em'
              }}
            >
              Empowering senior minds.<br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #818cf8 0%, #38bdf8 50%, #c084fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Play. Remember. Connect.
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal animation="up" delay={300}>
            <p
              style={{
                fontSize: 'calc(1.2rem * var(--font-scale))',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                margin: 'var(--space-6) auto',
                maxWidth: '740px'
              }}
            >
              A high-precision cognitive companion, personalized memory reminiscence engine, and sovereign patient-mentor support system built for senior citizens, supportive family members, and accredited healthcare practitioners.
            </p>
          </ScrollReveal>

          {/* Hero CTAs */}
          <ScrollReveal animation="up" delay={400}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary btn-hero"
                onClick={() => onNavigatePublic('PUBLIC_EXPLORE')}
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
                  boxShadow: '0 8px 28px rgba(99, 102, 241, 0.45)'
                }}
              >
                <Sparkles size={18} />
                <span>EXPLORE 12 ACTIVITIES ✨</span>
              </button>

              <button
                className="btn btn-outline btn-hero"
                onClick={() => onNavigatePublic('PUBLIC_REGISTER')}
              >
                <span>CREATE ACCOUNT</span>
                <ArrowRight size={18} />
              </button>

              <button
                className="btn btn-ghost btn-hero"
                onClick={() => onNavigatePublic('PUBLIC_USER_GUIDANCE')}
                style={{ border: '1px solid rgba(255, 255, 255, 0.1)' }}
              >
                <BookOpen size={18} />
                <span>USER MANUAL</span>
              </button>
            </div>
          </ScrollReveal>

          {/* Core Security & Quality Pillars */}
          <ScrollReveal animation="up" delay={500}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 'var(--space-6)',
                marginTop: 'var(--space-10)',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Lock size={16} color="#38bdf8" />
                <span>Zero Guest Data Leakage</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <ShieldCheck size={16} color="#34d399" />
                <span>Sovereign Link Revocation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Activity size={16} color="#818cf8" />
                <span>6 Longitudinal Cognitive Domains</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Live Metric Highlights */}
      <section className="container" style={{ maxWidth: '1180px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
          <ScrollReveal delay={100}>
            <div className="card" style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <span className="metric-value">12</span>
              <h3 style={{ fontSize: '1.05rem', marginTop: '6px', color: '#ffffff' }}>Cognitive Activities</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>Stress-free, calibrated daily brain exercises</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="card" style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <span className="metric-value">6</span>
              <h3 style={{ fontSize: '1.05rem', marginTop: '6px', color: '#ffffff' }}>Mind Journey Stages</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>Progression from Beginning to Connecting</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="card" style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <span className="metric-value">100%</span>
              <h3 style={{ fontSize: '1.05rem', marginTop: '6px', color: '#ffffff' }}>Patient Sovereignty</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>Consent-based mentor & doctor links</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="card" style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <span className="metric-value">0%</span>
              <h3 style={{ fontSize: '1.05rem', marginTop: '6px', color: '#ffffff' }}>Cognitive Strain</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>Calming audio raags and voice cues</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3 Core Roles Architecture */}
      <section className="container" style={{ maxWidth: '1180px' }}>
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <span className="badge badge-primary" style={{ marginBottom: '8px' }}>Ecosystem Isolation</span>
            <h2 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800 }}>
              Purpose-Built Workspaces for Every Stakeholder
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '6px', maxWidth: '640px', margin: '6px auto 0 auto' }}>
              Each participant accesses a personalized dashboard with cryptographic role separation.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
          {/* Senior Patient Card */}
          <ScrollReveal delay={100}>
            <div className="card card-interactive" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ fontSize: '2.8rem', marginBottom: 'var(--space-4)' }}>👴</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>For Senior Citizens</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
                  12 calming cognitive games, large tactile touch targets, voice guidance commands, daily routine checklist, and soothing Indian classical raags.
                </p>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => onNavigatePublic('PUBLIC_LOGIN')}
                style={{ marginTop: 'var(--space-6)', width: '100%' }}
              >
                <span>Access Patient Portal</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </ScrollReveal>

          {/* Mentor / Family Caregiver Card */}
          <ScrollReveal delay={200}>
            <div className="card card-interactive" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ fontSize: '2.8rem', marginBottom: 'var(--space-4)' }}>🤝</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>For Family Mentors</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
                  Connect securely with your loved one using their unique <code>@username</code>. Track daily streaks, manage medication reminders, and send uplifting messages.
                </p>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => onNavigatePublic('PUBLIC_LOGIN')}
                style={{ marginTop: 'var(--space-6)', width: '100%' }}
              >
                <span>Access Mentor Portal</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </ScrollReveal>

          {/* Doctor / Specialist Card */}
          <ScrollReveal delay={300}>
            <div className="card card-interactive" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
              <div>
                <div style={{ fontSize: '2.8rem', marginBottom: 'var(--space-4)' }}>🩺</div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>For Healthcare Providers</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 'var(--space-2)', lineHeight: 1.6 }}>
                  Review longitudinal non-diagnostic trends, log clinical consultation notes, and collaborate with family caregivers with explicit patient consent.
                </p>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => onNavigatePublic('PUBLIC_FOR_DOCTORS')}
                style={{ marginTop: 'var(--space-6)', width: '100%' }}
              >
                <span>Explore Clinical Centers</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 12 Cognitive Games Interactive Catalog Showcase */}
      <section className="container" style={{ maxWidth: '1180px' }}>
        <div className="card card-hero" style={{ padding: 'var(--space-8)' }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
              <span className="badge badge-cyan" style={{ marginBottom: 'var(--space-3)' }}>
                🎮 Complete 12-Activity Suite
              </span>
              <h2 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800 }}>
                Calibrated Brain Exercises
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '640px', margin: 'var(--space-2) auto var(--space-6) auto' }}>
                Filter across cognitive domains to discover activities tailored for memory, focus, and logic.
              </p>

              {/* Filter Tabs */}
              <div style={{ display: 'inline-flex', gap: '8px', backgroundColor: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  className={`btn ${activeCategory === 'ALL' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setActiveCategory('ALL')}
                  style={{ minHeight: '36px', padding: '6px 14px', fontSize: '0.85rem' }}
                >
                  All 12 Activities
                </button>
                <button
                  className={`btn ${activeCategory === 'MEMORY' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setActiveCategory('MEMORY')}
                  style={{ minHeight: '36px', padding: '6px 14px', fontSize: '0.85rem' }}
                >
                  Visual & Word Memory
                </button>
                <button
                  className={`btn ${activeCategory === 'ATTENTION' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setActiveCategory('ATTENTION')}
                  style={{ minHeight: '36px', padding: '6px 14px', fontSize: '0.85rem' }}
                >
                  Attention & Sequences
                </button>
                <button
                  className={`btn ${activeCategory === 'LOGIC' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setActiveCategory('LOGIC')}
                  style={{ minHeight: '36px', padding: '6px 14px', fontSize: '0.85rem' }}
                >
                  Executive Logic & Routine
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Grid of Games */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--space-4)' }}>
            {filteredGames.map((game) => (
              <div
                key={game.id}
                className="card card-interactive cute-game-card"
                onClick={() => onNavigatePublic('PUBLIC_EXPLORE')}
                style={{
                  padding: 'var(--space-4)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="cute-game-badge" style={{ fontSize: '2rem' }}>{game.icon}</span>
                  <span className="badge badge-outline" style={{ fontSize: '0.75rem' }}>{game.domain}</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>{game.name}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5, flex: 1 }}>{game.desc}</p>
                <span className="text-xs" style={{ color: '#38bdf8', fontWeight: 700, marginTop: '4px' }}>
                  Click to Explore & Play →
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
            <button className="btn btn-primary btn-hero" onClick={() => onNavigatePublic('PUBLIC_EXPLORE')}>
              <Sparkles size={18} />
              <span>EXPLORE ALL 12 ACTIVITIES & GAMES</span>
            </button>
          </div>
        </div>
      </section>

      {/* User Guidance Callout Banner */}
      <section className="container" style={{ maxWidth: '1180px' }}>
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(20, 30, 60, 0.8) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            padding: 'var(--space-8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-6)',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <BookOpen size={18} color="var(--primary)" />
              <span className="badge badge-cyan">New to PROJUN?</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Explore the Comprehensive User Guidance & System Manual</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '6px', lineHeight: 1.6 }}>
              Read step-by-step instructions for senior citizens, caregiver linking tutorials, clinical workflows, and emergency safety protocols.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => onNavigatePublic('PUBLIC_USER_GUIDANCE')}
            style={{ padding: '12px 24px' }}
          >
            <span>Open System Manual</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};
