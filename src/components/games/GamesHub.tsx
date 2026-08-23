import React, { useState } from 'react';
import { GameType, CognitiveDomain } from '../../types';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  Gamepad2,
  Sparkles,
  Play,
  Filter,
  Brain,
  Zap,
  Clock,
  Award,
  Star,
  Flame,
  Heart,
  Smile,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CuteMascot } from '../common/CuteMascot';
import { ScrollReveal } from '../common/ScrollReveal';

interface GamesHubProps {
  onSelectGame?: (gameType: GameType) => void;
  onStartGame?: (gameType: GameType) => void;
}

interface GameMeta {
  id: GameType;
  title: string;
  domain: CognitiveDomain;
  domainName: string;
  description: string;
  icon: string;
  color: string;
  glowColor: string;
  timeEstimate: string;
  difficulty: 'Beginner' | 'Easy' | 'Moderate' | 'Dynamic';
  funFact: string;
}

export const ALL_GAMES: GameMeta[] = [
  {
    id: 'memory-match',
    title: 'Botanical Memory Match',
    domain: 'memory',
    domainName: 'Visual Memory',
    description: 'Flip soothing botanical tiles to uncover matching pairs in peaceful nature.',
    icon: '🌸',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    timeEstimate: '2-3 min',
    difficulty: 'Dynamic',
    funFact: 'Strengthens hippocampus recall pathways with gentle visual cues.'
  },
  {
    id: 'picture-recall',
    title: 'Garden Scene Recall',
    domain: 'memory',
    domainName: 'Scene Memory',
    description: 'Observe a vibrant Indian courtyard, then recall delightful hidden details.',
    icon: '🏡',
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Easy',
    funFact: 'Boosts spatial orientation and episodic details retention.'
  },
  {
    id: 'word-recall',
    title: 'Word & Category Recall',
    domain: 'language',
    domainName: 'Semantic Focus',
    description: 'Identify matching category pairs, poetic proverbs, and semantic word groups.',
    icon: '📖',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Exercises temporal lobe semantic fluency.'
  },
  {
    id: 'number-recall',
    title: 'Number Keypad Recall',
    domain: 'memory',
    domainName: 'Working Memory',
    description: 'Remember and input sequential phone digits and joyful number sequences.',
    icon: '🔢',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    timeEstimate: '3 min',
    difficulty: 'Dynamic',
    funFact: 'Activates prefrontal working memory loops.'
  },
  {
    id: 'pattern-recognition',
    title: 'Rangoli Pattern Logic',
    domain: 'pattern',
    domainName: 'Executive Function',
    description: 'Complete mesmerizing geometric Rangoli patterns with colorful symmetry.',
    icon: '🔷',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Moderate',
    funFact: 'Promotes non-verbal reasoning and spatial problem-solving.'
  },
  {
    id: 'simple-calculation',
    title: 'Blossom Garden Math',
    domain: 'speed',
    domainName: 'Processing Speed',
    description: 'Count blooming marigolds and solve gentle, stress-free garden arithmetic.',
    icon: '🌻',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Refreshes parietal cortex calculation efficiency.'
  },
  {
    id: 'object-matching',
    title: 'Chai & Daily Object Pair',
    domain: 'executive',
    domainName: 'Functional Association',
    description: 'Pair comforting household treasures like teapots, reading glasses, and keys.',
    icon: '☕',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Sharpens daily functional recognition and independent living skills.'
  },
  {
    id: 'sequence-memory',
    title: 'Harmonic Sitar Sequence',
    domain: 'attention',
    domainName: 'Harmonic Focus',
    description: 'Follow glowing musical chime sequences playing gentle meditative raags.',
    icon: '🎵',
    color: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    timeEstimate: '3 min',
    difficulty: 'Dynamic',
    funFact: 'Synchronizes audio-visual auditory cortex pathways.'
  },
  {
    id: 'attention-challenge',
    title: 'Curious Peacock Spotter',
    domain: 'attention',
    domainName: 'Sustained Attention',
    description: 'Spot the subtle smiling friendly difference in a field of colorful feathers.',
    icon: '🦚',
    color: '#6366f1',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Moderate',
    funFact: 'Builds selective focus and visual discrimination agility.'
  },
  {
    id: 'category-sorting',
    title: 'Bazaar Basket Sorting',
    domain: 'executive',
    domainName: 'Cognitive Flexibility',
    description: 'Sort delicious fruits, spices, and fragrant jasmine into harvest baskets.',
    icon: '🧺',
    color: '#0ea5e9',
    glowColor: 'rgba(14, 165, 233, 0.4)',
    timeEstimate: '3 min',
    difficulty: 'Easy',
    funFact: 'Improves categorical flexibility and executive decision speed.'
  },
  {
    id: 'family-photo-recall',
    title: 'Treasured Family Album',
    domain: 'memory',
    domainName: 'Emotional Recall',
    description: 'Explore cherished family photographs, reconnect with happy memories.',
    icon: '📸',
    color: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Evokes deep autobiographical emotional memory.'
  },
  {
    id: 'routine-sequencing',
    title: 'Morning Chai Steps',
    domain: 'executive',
    domainName: 'Temporal Planning',
    description: 'Arrange everyday steps in order, like brewing ginger chai or watering plants.',
    icon: '🫖',
    color: '#d97706',
    glowColor: 'rgba(217, 119, 6, 0.4)',
    timeEstimate: '3 min',
    difficulty: 'Easy',
    funFact: 'Re-establishes procedural memory and daily routine rhythm.'
  },
  // 10 New Games (13 to 22)
  {
    id: 'memory-pairs',
    title: 'Memory Pairs',
    domain: 'memory',
    domainName: 'Visual Memory',
    description: 'Cards briefly reveal their symbols. Remember where matching cards are hidden.',
    icon: '🧠',
    color: '#ec4899',
    glowColor: 'rgba(236, 72, 153, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Dynamic',
    funFact: 'Exercises short-term episodic visual memory.'
  },
  {
    id: 'what-changed',
    title: 'What Changed?',
    domain: 'attention',
    domainName: 'Visual Attention',
    description: 'Observe a colorful scene, then identify what item was moved or replaced.',
    icon: '👀',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Easy',
    funFact: 'Strengthens change detection and visual scanning.'
  },
  {
    id: 'remember-order',
    title: 'Remember the Order',
    domain: 'memory',
    domainName: 'Sequence Memory',
    description: 'Watch a sequence of objects appear and reproduce their exact order.',
    icon: '➡️',
    color: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Dynamic',
    funFact: 'Engages serial-order working memory processing.'
  },
  {
    id: 'find-different',
    title: 'Find the Different One',
    domain: 'attention',
    domainName: 'Visual Discrimination',
    description: 'Scan the grid of symbols and tap the one item that looks different.',
    icon: '🎯',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Refines selective focus and feature segregation.'
  },
  {
    id: 'daily-object-memory',
    title: 'Daily Object Memory',
    domain: 'memory',
    domainName: 'Familiar Recall',
    description: 'Remember familiar everyday treasures on the table like cups, keys, and clocks.',
    icon: '☕',
    color: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Reinforces everyday object familiarity and semantic recall.'
  },
  {
    id: 'simple-routine-order',
    title: 'Simple Routine Order',
    domain: 'executive',
    domainName: 'Daily Routine',
    description: 'Arrange daily activities like brushing teeth, breakfast, and walking in order.',
    icon: '🌅',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Maintains daily life activity sequencing and independence.'
  },
  {
    id: 'face-name-memory',
    title: 'Face & Name Memory',
    domain: 'memory',
    domainName: 'Social Memory',
    description: 'Meet warm, friendly character faces and remember their names.',
    icon: '🤝',
    color: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Easy',
    funFact: 'Activates fusiform face area and social reminiscence pathways.'
  },
  {
    id: 'sound-memory',
    title: 'Sound Memory',
    domain: 'attention',
    domainName: 'Auditory Memory',
    description: 'Listen to a calming chime or bird chirp and identify the sound you heard.',
    icon: '🔔',
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Beginner',
    funFact: 'Stimulates auditory discrimination and temporal lobe processing.'
  },
  {
    id: 'number-memory',
    title: 'Number Memory',
    domain: 'speed',
    domainName: 'Digit Span Memory',
    description: 'Memorize a short sequence of numbers and choose the matching card.',
    icon: '🔢',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Dynamic',
    funFact: 'Strengthens phonological loop and numerical working memory.'
  },
  {
    id: 'color-shape-memory',
    title: 'Color & Shape Memory',
    domain: 'pattern',
    domainName: 'Feature Binding',
    description: 'Memorize colorful geometric shapes and identify which color belongs to each shape.',
    icon: '🔴',
    color: '#0ea5e9',
    glowColor: 'rgba(14, 165, 233, 0.4)',
    timeEstimate: '2 min',
    difficulty: 'Easy',
    funFact: 'Enhances cognitive binding between color and shape features.'
  }
];

export const GamesHub: React.FC<GamesHubProps> = ({ onSelectGame, onStartGame }) => {
  const { pastSessions, elderlyProfile } = useAppData();
  const { playSound } = useAccessibility();
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredGames = ALL_GAMES.filter((g) => {
    const matchesDomain = selectedDomain === 'all' || g.domain === selectedDomain;
    const matchesSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.domainName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const handleGameLaunch = (gameType: GameType) => {
    playSound('success');
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {}

    if (onStartGame) onStartGame(gameType);
    else if (onSelectGame) onSelectGame(gameType);
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Cute Animated Hero Banner */}
      <ScrollReveal>
        <div
          className="card cute-mascot-card"
          style={{
            padding: 'var(--space-8) var(--space-6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-6)'
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-2)' }}>
              <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={13} className="sparkle-icon" />
                Explore 12 Brain Workouts
              </span>
              <span className="badge badge-warning">
                🔥 {elderlyProfile.streakDays} Day Streak
              </span>
            </div>

            <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
              Explore Cognitive Activities
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.05rem * var(--font-scale))', marginTop: '6px', lineHeight: 1.6 }}>
              Gentle, calibrated, zero-stress games crafted for joy, memory rejuvenation, focus, and confidence. Pick any activity to begin!
            </p>

            {/* Quick Metrics Bar */}
            <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-4)', flexWrap: 'wrap' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)', padding: '10px 18px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38bdf8' }}>{pastSessions.length}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Completed Workouts</div>
              </div>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)', padding: '10px 18px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#a855f7' }}>12 / 12</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Activities Unlocked</div>
              </div>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)', padding: '10px 18px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>0% Stress</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Zero Frustration AI</div>
              </div>
            </div>
          </div>

          {/* Animated Cute Mascot with Floating Hearts */}
          <div style={{ margin: '0 auto' }}>
            <CuteMascot
              size={140}
              message="Which game shall we play today?"
              subMessage="Tap any card to exercise your sharp mind! 🌟"
              interactive={true}
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Domain Filter & Search Bar */}
      <ScrollReveal delay={100}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {/* Domain Chips */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginRight: '4px' }}>
              <Filter size={16} /> Category:
            </span>
            {[
              { id: 'all', label: '✨ All 22 Activities', color: 'var(--primary)' },
              { id: 'memory', label: '🌸 Memory', color: '#a855f7' },
              { id: 'attention', label: '🎯 Attention', color: '#6366f1' },
              { id: 'pattern', label: '🔷 Logic & Pattern', color: '#06b6d4' },
              { id: 'speed', label: '🌻 Speed & Numbers', color: '#10b981' },
              { id: 'language', label: '📖 Language', color: '#3b82f6' },
              { id: 'executive', label: '☕ Everyday Routines', color: '#ec4899' }
            ].map((chip) => (
              <button
                key={chip.id}
                className={`btn cute-pill-btn ${selectedDomain === chip.id ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  playSound('tap');
                  setSelectedDomain(chip.id);
                }}
                style={{
                  fontSize: '0.86rem',
                  borderColor: selectedDomain === chip.id ? undefined : 'rgba(255, 255, 255, 0.1)'
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 12 Rich & Cute Game Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
        {filteredGames.map((game, idx) => (
          <ScrollReveal key={game.id} delay={idx * 60}>
            <div
              className="cute-game-card"
              onClick={() => handleGameLaunch(game.id)}
              style={{
                padding: 'var(--space-6)',
                gap: 'var(--space-4)',
                borderTop: `4px solid ${game.color}`,
                cursor: 'pointer',
                ['--card-glow' as any]: game.glowColor,
                ['--card-border' as any]: game.color,
                height: '100%'
              }}
            >
              <div>
                {/* Card Header with Icon & Time */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                  <div
                    className="cute-game-badge"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-xl)',
                      lineHeight: 1,
                      boxShadow: `0 4px 16px ${game.glowColor}`
                    }}
                  >
                    {game.icon}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                    <span className="badge badge-outline" style={{ fontSize: '0.76rem' }}>
                      <Clock size={12} /> {game.timeEstimate}
                    </span>
                    <span className="badge badge-primary" style={{ fontSize: '0.72rem', backgroundColor: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                      ⭐ {game.difficulty}
                    </span>
                  </div>
                </div>

                {/* Domain Pill */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: game.color,
                      boxShadow: `0 0 8px ${game.color}`
                    }}
                  />
                  <span className="text-xs" style={{ fontWeight: 800, color: game.color, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {game.domainName}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: 'calc(1.25rem * var(--font-scale))', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
                  {game.title}
                </h3>

                {/* Description */}
                <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(0.92rem * var(--font-scale))', marginTop: 'var(--space-2)', lineHeight: 1.55 }}>
                  {game.description}
                </p>

                {/* Fun Fact Badge */}
                <div style={{ marginTop: 'var(--space-3)', padding: '8px 12px', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  💡 {game.funFact}
                </div>
              </div>

              {/* Play Button */}
              <button
                className="btn btn-primary"
                style={{
                  width: '100%',
                  background: `linear-gradient(135deg, ${game.color} 0%, rgba(99, 102, 241, 0.8) 100%)`,
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  boxShadow: `0 6px 20px ${game.glowColor}`,
                  fontWeight: 700,
                  fontSize: '0.92rem'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleGameLaunch(game.id);
                }}
              >
                <Play size={16} fill="#ffffff" />
                <span>START ACTIVITY</span>
              </button>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};
