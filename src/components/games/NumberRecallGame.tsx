import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface NumberRecallGameProps {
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

export const NumberRecallGame: React.FC<NumberRecallGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, settings } = useAccessibility();
  const [round, setRound] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [phase, setPhase] = useState<'showing' | 'input'>('showing');
  const [currentDisplayNum, setCurrentDisplayNum] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState<number>(Date.now());
  const [feedback, setFeedback] = useState('Watch the numbers appear one by one...');

  const maxRounds = 3;
  const digitsCount = round + (difficulty === 'beginner' ? 2 : 3); // 3-5 digits

  const startRound = (r: number) => {
    setPhase('showing');
    setUserSequence([]);
    setFeedback('👀 Remember this number sequence...');
    
    const count = r + (difficulty === 'beginner' ? 2 : 3);
    const newSeq: number[] = [];
    for (let i = 0; i < count; i++) {
      newSeq.push(Math.floor(Math.random() * 9) + 1);
    }
    setSequence(newSeq);

    // Show digits sequentially
    newSeq.forEach((digit, idx) => {
      setTimeout(() => {
        setCurrentDisplayNum(digit);
        playSound('tap');
        setTimeout(() => {
          setCurrentDisplayNum(null);
          if (idx === newSeq.length - 1) {
            setTimeout(() => {
              setPhase('input');
              setFeedback('👉 Tap the numbers in the same order!');
            }, 300);
          }
        }, 700);
      }, (idx + 1) * 1100);
    });
  };

  useEffect(() => {
    startRound(1);
  }, [difficulty]);

  const handleDigitTap = (digit: number) => {
    if (phase !== 'input') return;
    playSound('tap');

    const nextUserSeq = [...userSequence, digit];
    setUserSequence(nextUserSeq);

    const step = nextUserSeq.length - 1;
    if (digit === sequence[step]) {
      if (nextUserSeq.length === sequence.length) {
        // Round passed!
        playSound('success');
        if (round < maxRounds) {
          setFeedback('🎉 Correct! Getting ready for the next round...');
          setTimeout(() => {
            const nextRound = round + 1;
            setRound(nextRound);
            startRound(nextRound);
          }, 1200);
        } else {
          // Finished!
          const duration = Math.max(12, Math.round((Date.now() - startTime) / 1000));
          const score = Math.max(80, 100 - mistakes * 6);
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(75, 100 - mistakes * 8),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Superb working memory! You recalled complex numeric sequences with accuracy.'
          });
        }
      }
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite. Let us watch the numbers again together.');
      setTimeout(() => {
        startRound(round);
      }, 1000);
    }
  };

  const progressPercent = Math.round((round / maxRounds) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🔢</span>
          <span style={{ fontWeight: 700 }}>Round: {round} of {maxRounds}</span>
        </div>
        <div className="badge badge-primary">Working Digits: {digitsCount}</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div
        style={{
          backgroundColor: phase === 'showing' ? 'var(--secondary-light)' : 'var(--primary-surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-2) var(--space-3)',
          textAlign: 'center',
          fontWeight: 600,
          color: phase === 'showing' ? 'var(--secondary-hover)' : 'var(--primary-hover)',
          fontSize: 'calc(0.95rem * var(--font-scale))'
        }}
      >
        {feedback}
      </div>

      {/* Center Display Card */}
      <div
        style={{
          minHeight: '130px',
          backgroundColor: 'var(--surface)',
          border: '2px solid var(--primary-light)',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--space-3)',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        {phase === 'showing' ? (
          <span
            style={{
              fontSize: 'calc(4.5rem * var(--font-scale))',
              fontWeight: 800,
              color: 'var(--primary)',
              lineHeight: 1
            }}
          >
            {currentDisplayNum !== null ? currentDisplayNum : '•'}
          </span>
        ) : (
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            {sequence.map((_, i) => (
              <div
                key={i}
                style={{
                  width: '48px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: userSequence[i] !== undefined ? 'var(--primary-surface)' : 'var(--background-secondary)',
                  border: `2px solid ${userSequence[i] !== undefined ? 'var(--primary)' : 'var(--border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'calc(1.8rem * var(--font-scale))',
                  fontWeight: 800,
                  color: 'var(--primary)'
                }}
              >
                {userSequence[i] !== undefined ? userSequence[i] : ''}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Numeric Keypad */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            className="btn btn-outline"
            onClick={() => handleDigitTap(num)}
            disabled={phase !== 'input'}
            style={{
              minHeight: 'calc(62px * var(--target-scale))',
              fontSize: 'calc(1.8rem * var(--font-scale))',
              fontWeight: 800,
              borderRadius: 'var(--radius-lg)'
            }}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};
