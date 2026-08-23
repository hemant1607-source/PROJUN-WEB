import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface SimpleCalculationGameProps {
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

const ROUNDS = [
  {
    id: 1,
    prompt: 'How many golden sunflowers are blooming in the garden?',
    items: ['🌻', '🌻', '🌻', '🌻', '🌻'],
    correct: 5,
    choices: [3, 4, 5, 6]
  },
  {
    id: 2,
    prompt: 'How many sweet red apples are on the fruit tray?',
    items: ['🍎', '🍎', '🍎', '🍎', '🍎', '🍎'],
    correct: 6,
    choices: [4, 5, 6, 7]
  },
  {
    id: 3,
    prompt: 'Gentle Addition: 4 Pink Lilies + 3 White Lotuses = ?',
    items: ['🌸', '🌸', '🌸', '🌸', '🪷', '🪷', '🪷'],
    correct: 7,
    choices: [5, 6, 7, 8]
  }
];

export const SimpleCalculationGame: React.FC<SimpleCalculationGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Count the items in the garden and tap your answer.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const current = ROUNDS[index];

  const handleChoice = (num: number) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelected(num);

    if (num === current.correct) {
      playSound('success');
      setFeedback('🌸 Splendid! That is the exact count.');

      setTimeout(() => {
        if (index < ROUNDS.length - 1) {
          setIndex((i) => i + 1);
          setSelected(null);
          setFeedback('Count the items in the garden and tap your answer.');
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
            feedbackMessage: 'Great counting and mental calculation speed! Your focus is admirable.'
          });
        }
      }, 950);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite. Let us count once more gently.');
      setTimeout(() => {
        setSelected(null);
        setIsProcessing(false);
      }, 900);
    }
  };

  const progressPercent = Math.round(((index + 1) / ROUNDS.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🔢</span>
          <span style={{ fontWeight: 700 }}>Garden: {index + 1} of {ROUNDS.length}</span>
        </div>
        <div className="badge badge-primary">Processing Speed</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="prompt-card" style={{ padding: 'var(--space-3)' }}>
        <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', color: 'var(--text-primary)' }}>
          {current.prompt}
        </h3>
      </div>

      <div className="number-garden-canvas">
        {current.items.map((emoji, idx) => (
          <span key={idx} className="garden-item">
            {emoji}
          </span>
        ))}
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        {current.choices.map((choice) => {
          let btnStyle = 'btn btn-outline';
          if (selected === choice) {
            btnStyle = choice === current.correct ? 'btn btn-success' : 'btn btn-primary';
          }
          return (
            <button
              key={choice}
              className={btnStyle}
              onClick={() => handleChoice(choice)}
              disabled={isProcessing}
              style={{
                minHeight: 'calc(68px * var(--target-scale))',
                fontSize: 'calc(1.8rem * var(--font-scale))',
                fontWeight: 800,
                borderRadius: 'var(--radius-lg)'
              }}
              aria-label={`Option ${choice}`}
            >
              {choice}
            </button>
          );
        })}
      </div>
    </div>
  );
};
