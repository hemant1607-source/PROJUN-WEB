import React from 'react';
import { GameType } from '../../types';
import { useAppData } from '../../context/AppDataContext';
import { getGameDisplayName } from '../../services/aiRecommendationService';
import { Play, Sparkles, Clock } from 'lucide-react';

interface DailyActivityHeroProps {
  onStartGame: (gameType: GameType) => void;
}

export const DailyActivityHero: React.FC<DailyActivityHeroProps> = ({ onStartGame }) => {
  const { aiRecommendation } = useAppData();

  const gameIcons: Record<string, string> = {
    'memory-match': '🧠',
    'picture-recall': '🖼️',
    'word-recall': '📖',
    'number-recall': '🔢',
    'pattern-recognition': '🔷',
    'simple-calculation': '🌱',
    'object-matching': '🔍',
    'sequence-memory': '🎵',
    'attention-challenge': '🎯',
    'category-sorting': '🧺',
    'family-photo-recall': '👨‍👩‍👧‍👦',
    'routine-sequencing': '⏰'
  };

  const gameIcon = gameIcons[aiRecommendation.recommendedGame] || '🧠';
  const gameTitle = getGameDisplayName(aiRecommendation.recommendedGame);

  return (
    <div
      className="card card-highlight"
      style={{
        padding: 'var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)',
        border: '1px solid var(--border)'
      }}
    >
      {/* Top Tag & Duration */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="badge badge-primary" style={{ gap: '6px' }}>
          <Sparkles size={14} /> AI Tailored Workout
        </span>
        <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={13} /> 3 Minutes
        </span>
      </div>

      {/* Main Activity Title & Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div
          style={{
            fontSize: 'calc(3rem * var(--font-scale))',
            lineHeight: 1,
            backgroundColor: 'var(--primary-light)',
            padding: 'var(--space-3)',
            borderRadius: 'var(--radius-lg)',
            flexShrink: 0
          }}
        >
          {gameIcon}
        </div>

        <div>
          <h2 style={{ fontSize: 'calc(1.45rem * var(--font-scale))', fontWeight: 800, color: 'var(--text-primary)' }}>
            {gameTitle}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(0.95rem * var(--font-scale))', marginTop: '2px' }}>
            {aiRecommendation.actionCallout}
          </p>
        </div>
      </div>

      {/* Rationale Box */}
      <div
        style={{
          backgroundColor: 'var(--background-secondary)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-3) var(--space-4)',
          fontSize: 'calc(0.9rem * var(--font-scale))',
          color: 'var(--text-secondary)',
          lineHeight: 1.5
        }}
      >
        💡 <strong>Personalized Focus:</strong> {aiRecommendation.rationale}
      </div>

      {/* Big Clean Start Button */}
      <button
        className="btn btn-primary btn-hero"
        onClick={() => onStartGame(aiRecommendation.recommendedGame)}
        style={{ width: '100%', marginTop: 'var(--space-1)' }}
        aria-label={`Start today's activity: ${gameTitle}`}
      >
        <Play size={20} />
        <span>START TODAY&apos;S ACTIVITY</span>
      </button>
    </div>
  );
};
