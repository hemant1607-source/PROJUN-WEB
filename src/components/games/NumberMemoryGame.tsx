import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface NumberMemoryGameProps {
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

export const NumberMemoryGame: React.FC<NumberMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const digitCount = difficulty === 'beginner' ? 3 : difficulty === 'easy' ? 3 : difficulty === 'moderate' ? 4 : 5;
  const [currentRound, setCurrentRound] = useState(0);
  const [targetNumber, setTargetNumber] = useState<string>('');
  const [options, setOptions] = useState<string[]>([]);
  const [phase, setPhase] = useState<'showing' | 'recall'>('showing');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    // Generate random digit sequence
    let digits = '';
    for (let i = 0; i < digitCount; i++) {
      digits += Math.floor(Math.random() * 9 + 1).toString();
    }
    setTargetNumber(digits);

    // Generate 3 plausible distractors (e.g. swapped digits or offset)
    const distractor1 = digits.split('').reverse().join('');
    const distractor2 = digits
      .split('')
      .map((d, i) => (i === 1 ? (parseInt(d, 10) + 1) % 10 : d))
      .join('');
    const distractor3 = digits
      .split('')
      .map((d, i) => (i === 0 ? (parseInt(d, 10) + 2) % 10 : d))
      .join('');

    const choices = Array.from(new Set([digits, distractor1, distractor2, distractor3])).sort(
      () => Math.random() - 0.5
    );
    setOptions(choices);
    setSelectedOption(null);
    setPhase('showing');

    speak(`Memorize these numbers: ${digits.split('').join(' ')}`);

    const timer = setTimeout(() => {
      setPhase('recall');
      speak('Which number sequence did you see?');
    }, 3500);

    return () => clearTimeout(timer);
  }, [currentRound, digitCount]);

  const handleSelectOption = (opt: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(opt);

    const isCorrect = opt === targetNumber;
    if (isCorrect) {
      playSound('success');
      setScore((s) => s + 34);
      speak('Correct number recall!');
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak(`The correct sequence was ${targetNumber.split('').join(' ')}.`);
    }

    setTimeout(() => {
      if (currentRound + 1 < 3) {
        setCurrentRound((r) => r + 1);
      } else {
        const totalDuration = Math.max(1, Math.round((Date.now() - startTime) / 1000));
        const finalScore = Math.min(100, score + (isCorrect ? 34 : 0));
        const accuracy = Math.round((finalScore / 100) * 100);

        onComplete({
          score: finalScore,
          maxScore: 100,
          accuracy,
          durationSeconds: totalDuration,
          mistakes,
          feedbackMessage:
            finalScore >= 75
              ? 'Sharp numerical recall! You remembered the digit sequences accurately.'
              : 'Good working memory workout! Number recall strengthens prefrontal focus.'
        });
      }
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
        Round {currentRound + 1} of 3
      </div>

      {phase === 'showing' && (
        <div style={{ padding: 'var(--space-4) 0' }}>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.1rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember the digits:
          </div>

          <div
            style={{
              display: 'inline-flex',
              gap: '12px',
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              padding: 'var(--space-6) var(--space-8)',
              borderRadius: 'var(--radius-xl)',
              border: '2px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 8px 32px rgba(99, 102, 241, 0.25)'
            }}
          >
            {targetNumber.split('').map((d, i) => (
              <span
                key={i}
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '0.1em'
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      )}

      {phase === 'recall' && (
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-5)' }}>
            Which number sequence did you see?
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '14px',
              maxWidth: '440px',
              margin: '0 auto'
            }}
          >
            {options.map((opt, i) => {
              const isSelected = selectedOption === opt;
              const isCorrect = opt === targetNumber;

              let bg = 'rgba(30, 41, 59, 0.85)';
              let border = '1px solid rgba(255, 255, 255, 0.15)';

              if (selectedOption !== null) {
                if (isCorrect) {
                  bg = 'rgba(52, 211, 153, 0.3)';
                  border = '2px solid #34d399';
                } else if (isSelected) {
                  bg = 'rgba(248, 113, 113, 0.3)';
                  border = '2px solid #f87171';
                }
              }

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  disabled={selectedOption !== null}
                  style={{
                    padding: '18px 12px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: bg,
                    border,
                    color: '#ffffff',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    cursor: selectedOption === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && isCorrect && <CheckCircle2 size={22} color="#34d399" />}
                  {selectedOption !== null && isSelected && !isCorrect && <AlertCircle size={22} color="#f87171" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
