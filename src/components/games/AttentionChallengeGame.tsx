import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface AttentionChallengeGameProps {
  difficulty: DifficultyLevel;
  onComplete: (stats: {
    score: number;
    maxScore: number;
    accuracy: number;
    durationSeconds: number;
    mistakes: number;
    feedbackMessage: string;
  }) => void;
}

const CHALLENGES = [
  {
    id: 1,
    prompt: 'Spot the single unique pink lotus hidden among the yellow sunflowers:',
    grid: ['🌻', '🌻', '🌻', '🌻', '🌸', '🌻', '🌻', '🌻', '🌻'],
    targetIndex: 4
  },
  {
    id: 2,
    prompt: 'Find the single butterfly resting among the green leaves:',
    grid: ['🍃', '🍃', '🍃', '🦋', '🍃', '🍃', '🍃', '🍃', '🍃'],
    targetIndex: 3
  },
  {
    id: 3,
    prompt: 'Spot the ripe golden mango among the fresh green apples:',
    grid: ['🍏', '🍏', '🍏', '🍏', '🍏', '🍏', '🥭', '🍏', '🍏'],
    targetIndex: 6
  }
];

export const AttentionChallengeGame: React.FC<AttentionChallengeGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Scan the grid carefully and tap the odd item out.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const current = CHALLENGES[index];

  const handleTileTap = (tileIdx: number) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelectedIdx(tileIdx);

    if (tileIdx === current.targetIndex) {
      playSound('success');
      setFeedback('✨ Brilliant attention! You spotted the unique item immediately.');

      setTimeout(() => {
        if (index < CHALLENGES.length - 1) {
          setIndex((i) => i + 1);
          setSelectedIdx(null);
          setFeedback('Scan the grid carefully and tap the odd item out.');
          setIsProcessing(false);
        } else {
          const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
          const score = Math.max(85, 100 - mistakes * 5);
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 8),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Superb sustained focus and perceptual attention! Nothing escaped your eye.'
          });
        }
      }, 950);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite that one. Look closely across all the rows.');
      setTimeout(() => {
        setSelectedIdx(null);
        setIsProcessing(false);
      }, 850);
    }
  };

  const progressPercent = Math.round(((index + 1) / CHALLENGES.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🎯</span>
          <span style={{ fontWeight: 700 }}>Challenge: {index + 1} of {CHALLENGES.length}</span>
        </div>
        <div className="badge badge-primary">Sustained Attention</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="prompt-card" style={{ padding: 'var(--space-3)' }}>
        <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))', color: 'var(--text-primary)' }}>
          {current.prompt}
        </h3>
      </div>

      <div
        style={{
          backgroundColor: 'var(--primary-surface)',
          border: '1px solid var(--primary-light)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-2) var(--space-3)',
          textAlign: 'center',
          fontWeight: 600,
          color: 'var(--primary-hover)',
          fontSize: 'calc(0.95rem * var(--font-scale))'
        }}
      >
        {feedback}
      </div>

      {/* 3x3 Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 'var(--space-3)',
          maxWidth: '380px',
          margin: '0 auto',
          width: '100%'
        }}
      >
        {current.grid.map((emoji, tileIdx) => {
          let btnClass = 'card card-interactive';
          let borderStyle = '2px solid var(--border)';
          let bg = 'var(--surface)';

          if (selectedIdx === tileIdx) {
            if (tileIdx === current.targetIndex) {
              borderStyle = '3px solid var(--success)';
              bg = 'var(--success-surface)';
            } else {
              borderStyle = '3px solid var(--warning)';
              bg = 'var(--warning-light)';
            }
          }

          return (
            <button
              key={tileIdx}
              onClick={() => handleTileTap(tileIdx)}
              disabled={isProcessing}
              style={{
                aspectRatio: '1 / 1',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: bg,
                border: borderStyle,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'calc(3.2rem * var(--font-scale))',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 200ms ease'
              }}
              aria-label={`Tile ${tileIdx + 1}`}
            >
              {emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
};
