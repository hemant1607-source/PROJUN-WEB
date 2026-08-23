import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ArrowRight, RotateCcw, Check, Sparkles } from 'lucide-react';

interface RememberOrderGameProps {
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

const SYMBOLS_POOL = ['🍎', '🐕', '⭐', '🚗', '🌻', '🎁', '🔔', '🎈'];

export const RememberOrderGame: React.FC<RememberOrderGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const count = difficulty === 'beginner' ? 3 : difficulty === 'easy' ? 3 : difficulty === 'moderate' ? 4 : 5;
  const [targetSequence, setTargetSequence] = useState<string[]>([]);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [availableChoices, setAvailableChoices] = useState<string[]>([]);
  const [phase, setPhase] = useState<'showing' | 'recall' | 'evaluated'>('showing');
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  // Generate sequence
  useEffect(() => {
    const shuffled = [...SYMBOLS_POOL].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, count);
    setTargetSequence(chosen);

    // Available choices: chosen + 2 extra distractors shuffled
    const pool = [...chosen, ...shuffled.slice(count, count + 2)].sort(() => Math.random() - 0.5);
    setAvailableChoices(pool);

    speak(`Remember the order of these ${count} items.`);

    const timer = setTimeout(() => {
      setPhase('recall');
      speak('Now tap the items in the same order from left to right.');
    }, 4000);

    return () => clearTimeout(timer);
  }, [count]);

  const handleTapChoice = (item: string) => {
    if (phase !== 'recall') return;
    playSound('tap');

    const nextUser = [...userSequence, item];
    setUserSequence(nextUser);

    if (nextUser.length === targetSequence.length) {
      // Evaluate
      setPhase('evaluated');
      let matches = 0;
      nextUser.forEach((sym, idx) => {
        if (sym === targetSequence[idx]) matches++;
      });

      const accuracy = Math.round((matches / targetSequence.length) * 100);
      const isPerfect = matches === targetSequence.length;
      const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));

      if (isPerfect) {
        playSound('success');
        speak('Perfect order!');
      } else {
        playSound('tap');
        setMistakes((m) => m + 1);
        speak(`You got ${matches} of ${count} in order!`);
      }

      setTimeout(() => {
        onComplete({
          score: accuracy,
          maxScore: 100,
          accuracy,
          durationSeconds,
          mistakes: isPerfect ? 0 : 1,
          feedbackMessage: isPerfect
            ? `Superb memory! You ordered all ${count} items flawlessly.`
            : `Good effort! You remembered ${matches} of ${count} in sequence.`
        });
      }, 2500);
    }
  };

  const handleReset = () => {
    playSound('tap');
    setUserSequence([]);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      {phase === 'showing' && (
        <div>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.15rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember the order:
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              maxWidth: '460px',
              margin: '0 auto'
            }}
          >
            {targetSequence.map((item, idx) => (
              <React.Fragment key={idx}>
                <span style={{ fontSize: '3.2rem', animation: 'scaleIn 0.3s ease' }}>{item}</span>
                {idx < targetSequence.length - 1 && <ArrowRight size={20} color="var(--primary)" opacity={0.6} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {(phase === 'recall' || phase === 'evaluated') && (
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: 'var(--space-3)' }}>
            Tap the items in the order you saw them ({userSequence.length}/{count}):
          </div>

          {/* User Slots */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: 'var(--space-6)'
            }}
          >
            {Array.from({ length: count }).map((_, idx) => {
              const item = userSequence[idx];
              const isEvaluated = phase === 'evaluated';
              const isCorrect = item === targetSequence[idx];

              return (
                <div
                  key={idx}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-lg)',
                    border: isEvaluated
                      ? isCorrect
                        ? '2px solid #34d399'
                        : '2px solid #f87171'
                      : '2px dashed rgba(255, 255, 255, 0.25)',
                    backgroundColor: isEvaluated
                      ? isCorrect
                        ? 'rgba(52, 211, 153, 0.2)'
                        : 'rgba(248, 113, 113, 0.2)'
                      : item
                      ? 'rgba(99, 102, 241, 0.25)'
                      : 'rgba(15, 23, 42, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.2rem'
                  }}
                >
                  {item || ''}
                </div>
              );
            })}
          </div>

          {/* Touch Item Pool */}
          {phase === 'recall' && (
            <div
              style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                maxWidth: '440px',
                margin: '0 auto var(--space-4) auto'
              }}
            >
              {availableChoices.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTapChoice(item)}
                  style={{
                    width: '68px',
                    height: '68px',
                    fontSize: '2.4rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.1s ease'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {phase === 'recall' && userSequence.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleReset}
              style={{ fontSize: '0.85rem' }}
            >
              <RotateCcw size={16} />
              <span>Clear Order</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
