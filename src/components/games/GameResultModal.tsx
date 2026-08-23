import React from 'react';
import { GameType, DifficultyLevel } from '../../types';
import { getGameDisplayName } from '../../services/aiRecommendationService';
import { CheckCircle2, RotateCcw, ArrowRight, Trophy, Sparkles, Clock, Target } from 'lucide-react';

interface GameResultModalProps {
  gameType: GameType;
  score: number;
  accuracy: number;
  durationSeconds: number;
  mistakes: number;
  difficulty: DifficultyLevel;
  feedbackMessage: string;
  onPlayAgain: () => void;
  onDone: () => void;
}

export const GameResultModal: React.FC<GameResultModalProps> = ({
  gameType,
  score,
  accuracy,
  durationSeconds,
  mistakes,
  difficulty,
  feedbackMessage,
  onPlayAgain,
  onDone
}) => {
  return (
    <div className="result-container" role="dialog" aria-modal="true">
      <div className="result-badge">🌟</div>
      <div>
        <h2 style={{ fontSize: 'calc(1.7rem * var(--font-scale))', color: 'var(--primary)', fontWeight: 800 }}>
          Activity Complete!
        </h2>
        <span className="badge badge-primary" style={{ marginTop: 'var(--space-1)', textTransform: 'capitalize' }}>
          {getGameDisplayName(gameType)} • {difficulty} level
        </span>
      </div>

      <p
        style={{
          fontSize: 'calc(1.15rem * var(--font-scale))',
          color: 'var(--text-secondary)',
          fontWeight: 600,
          lineHeight: 1.5,
          maxWidth: '480px'
        }}
      >
        {feedbackMessage}
      </p>

      {/* Stats Pill Grid */}
      <div className="stats-pill-grid">
        <div className="stat-pill">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Trophy size={14} />
            <span className="text-xs">Score</span>
          </div>
          <span style={{ fontSize: 'calc(1.6rem * var(--font-scale))', fontWeight: 800, color: 'var(--primary)' }}>
            {score}%
          </span>
        </div>

        <div className="stat-pill">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Target size={14} />
            <span className="text-xs">Accuracy</span>
          </div>
          <span style={{ fontSize: 'calc(1.6rem * var(--font-scale))', fontWeight: 800, color: 'var(--success)' }}>
            {accuracy}%
          </span>
        </div>

        <div className="stat-pill">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Clock size={14} />
            <span className="text-xs">Time</span>
          </div>
          <span style={{ fontSize: 'calc(1.6rem * var(--font-scale))', fontWeight: 800, color: 'var(--secondary)' }}>
            {durationSeconds}s
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          color: 'var(--success)',
          fontWeight: 700,
          fontSize: 'calc(1.05rem * var(--font-scale))',
          backgroundColor: 'var(--success-surface)',
          padding: 'var(--space-2) var(--space-4)',
          borderRadius: 'var(--radius-full)'
        }}
      >
        <CheckCircle2 size={22} />
        <span>Recorded to your Mind Journey</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', width: '100%', marginTop: 'var(--space-2)' }}>
        <button className="btn btn-outline" onClick={onPlayAgain}>
          <RotateCcw size={20} />
          <span>Play Again</span>
        </button>
        <button className="btn btn-primary" onClick={onDone}>
          <ArrowRight size={20} />
          <span>Next / Done</span>
        </button>
      </div>
    </div>
  );
};
