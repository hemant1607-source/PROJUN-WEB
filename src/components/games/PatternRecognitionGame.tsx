import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface PatternRecognitionGameProps {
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

const PUZZLES = [
  {
    id: 1,
    pattern: ['🌸', '🌻', '🌸', '🌻', '🌸'],
    question: 'What flower comes next in this garden pattern?',
    correct: '🌻',
    choices: ['🌻', '🌹', '🍇', '🍃']
  },
  {
    id: 2,
    pattern: ['🔵', '🟡', '🔵', '🟡', '🔵'],
    question: 'Complete the peaceful color rhythm:',
    correct: '🟡',
    choices: ['🟢', '🟡', '🔴', '🟣']
  },
  {
    id: 3,
    pattern: ['🍎', '🍎', '🍌', '🍎', '🍎'],
    question: 'Which fruit maintains the fruit basket pattern?',
    correct: '🍌',
    choices: ['🥭', '🍇', '🍌', '🥥']
  }
];

export const PatternRecognitionGame: React.FC<PatternRecognitionGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Observe the sequence and find the matching shape.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const current = PUZZLES[index];

  const handleSelect = (choice: string) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelected(choice);

    if (choice === current.correct) {
      playSound('success');
      setFeedback('✨ Beautiful! You identified the exact pattern rule.');

      setTimeout(() => {
        if (index < PUZZLES.length - 1) {
          setIndex((i) => i + 1);
          setSelected(null);
          setFeedback('Observe the sequence and find the matching shape.');
          setIsProcessing(false);
        } else {
          const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
          const score = Math.max(85, 100 - mistakes * 5);
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 10),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Great executive function and logical pattern recognition!'
          });
        }
      }, 950);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite. Look at the rhythm of the previous shapes.');
      setTimeout(() => {
        setSelected(null);
        setIsProcessing(false);
      }, 900);
    }
  };

  const progressPercent = Math.round(((index + 1) / PUZZLES.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🔷</span>
          <span style={{ fontWeight: 700 }}>Pattern: {index + 1} of {PUZZLES.length}</span>
        </div>
        <div className="badge badge-primary">Executive Logic</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="prompt-card">
        <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
          {current.question}
        </h3>

        {/* Pattern Display */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {current.pattern.map((item, i) => (
            <div
              key={i}
              style={{
                fontSize: 'calc(2.6rem * var(--font-scale))',
                backgroundColor: 'var(--surface)',
                border: '2px solid var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-2) var(--space-3)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              {item}
            </div>
          ))}
          <div
            style={{
              fontSize: 'calc(2.2rem * var(--font-scale))',
              backgroundColor: 'var(--accent-light)',
              border: '2px dashed var(--accent)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-2) var(--space-4)',
              fontWeight: 800,
              color: 'var(--accent)'
            }}
          >
            ❓
          </div>
        </div>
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
        {current.choices.map((choice, i) => {
          let btnStyle = 'btn btn-outline';
          if (selected === choice) {
            btnStyle = choice === current.correct ? 'btn btn-success' : 'btn btn-primary';
          }
          return (
            <button
              key={i}
              className={btnStyle}
              onClick={() => handleSelect(choice)}
              disabled={isProcessing}
              style={{
                minHeight: 'calc(74px * var(--target-scale))',
                fontSize: 'calc(2.4rem * var(--font-scale))',
                borderRadius: 'var(--radius-xl)'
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
