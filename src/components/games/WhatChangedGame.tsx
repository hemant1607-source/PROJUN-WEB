import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Eye, CheckCircle2, AlertCircle } from 'lucide-react';

interface WhatChangedGameProps {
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

interface RoundData {
  initialItems: string[];
  changedItems: string[];
  question: string;
  correctAnswer: string;
  options: string[];
  changeDesc: string;
}

const ROUNDS_POOL: RoundData[] = [
  {
    initialItems: ['🍎', '🕐', '🌳', '🏠', '🐕'],
    changedItems: ['🍎', '🕐', '🌸', '🏠', '🐕'],
    question: 'Which item changed in the scene?',
    correctAnswer: '🌸 Flower replaced the Tree 🌳',
    options: [
      '🌸 Flower replaced the Tree 🌳',
      '🍎 Apple turned into an Orange',
      '🐕 Dog moved away',
      '🏠 House disappeared'
    ],
    changeDesc: 'The green tree 🌳 turned into a cherry blossom 🌸.'
  },
  {
    initialItems: ['☕', '📖', '👓', '🪴'],
    changedItems: ['☕', '📖', '🪴'],
    question: 'Which object went missing?',
    correctAnswer: '👓 Reading Glasses',
    options: ['👓 Reading Glasses', '☕ Tea Cup', '📖 Storybook', '🪴 Flower Pot'],
    changeDesc: 'The reading glasses 👓 were removed.'
  },
  {
    initialItems: ['🚗', '🚲', '✈️', '⛵', '🚂'],
    changedItems: ['🚗', '🚲', '🚁', '⛵', '🚂'],
    question: 'Which vehicle is newly added in place of another?',
    correctAnswer: '🚁 Helicopter replaced the Airplane ✈️',
    options: [
      '🚁 Helicopter replaced the Airplane ✈️',
      '🚲 Bicycle changed into a Motorcycle',
      '🚗 Car disappeared',
      '⛵ Sailboat turned into a Submarine'
    ],
    changeDesc: 'The airplane ✈️ was replaced by a helicopter 🚁.'
  }
];

export const WhatChangedGame: React.FC<WhatChangedGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const [currentRound, setCurrentRound] = useState(0);
  const [phase, setPhase] = useState<'memorize' | 'hidden' | 'inspect' | 'result'>('memorize');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [startTime] = useState(Date.now());

  const roundData = ROUNDS_POOL[currentRound % ROUNDS_POOL.length];

  useEffect(() => {
    // Phase 1: Memorize initial scene (4 seconds)
    setPhase('memorize');
    speak('Observe the items in the scene carefully.');

    const timer1 = setTimeout(() => {
      setPhase('hidden');
      const timer2 = setTimeout(() => {
        setPhase('inspect');
        speak(roundData.question);
      }, 800);
      return () => clearTimeout(timer2);
    }, 4000);

    return () => clearTimeout(timer1);
  }, [currentRound]);

  const handleSelect = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);

    if (option === roundData.correctAnswer) {
      playSound('success');
      setScore((s) => s + 33);
      speak('Correct observation!');
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak('Not quite, look closely next time!');
    }

    setTimeout(() => {
      if (currentRound + 1 < ROUNDS_POOL.length) {
        setCurrentRound((r) => r + 1);
        setSelectedAnswer(null);
      } else {
        const totalDuration = Math.max(1, Math.round((Date.now() - startTime) / 1000));
        const finalScore = Math.min(100, score + (option === roundData.correctAnswer ? 34 : 0));
        const accuracy = Math.round((finalScore / 100) * 100);

        onComplete({
          score: finalScore,
          maxScore: 100,
          accuracy,
          durationSeconds: totalDuration,
          mistakes,
          feedbackMessage:
            finalScore >= 80
              ? 'Sharp visual attention! You spotted every subtle change.'
              : 'Great visual effort! Your scene observation is improving.'
        });
      }
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      {/* Round Indicator */}
      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
        Round {currentRound + 1} of {ROUNDS_POOL.length}
      </div>

      {phase === 'memorize' && (
        <div>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.1rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember these objects...
          </div>
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            {roundData.initialItems.map((item, i) => (
              <span key={i} style={{ fontSize: '3.5rem', animation: 'scaleIn 0.3s ease' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {phase === 'hidden' && (
        <div style={{ padding: 'var(--space-10) 0', color: 'var(--text-secondary)' }}>
          <Eye size={48} opacity={0.4} />
          <div style={{ marginTop: '8px' }}>Changing the scene...</div>
        </div>
      )}

      {phase === 'inspect' && (
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
            {roundData.question}
          </h3>

          {/* Changed Scene Display */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              padding: 'var(--space-5)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              marginBottom: 'var(--space-6)'
            }}
          >
            {roundData.changedItems.map((item, i) => (
              <span key={i} style={{ fontSize: '3.2rem' }}>
                {item}
              </span>
            ))}
          </div>

          {/* Large Choice Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '460px', margin: '0 auto' }}>
            {roundData.options.map((opt, i) => {
              const isSelected = selectedAnswer === opt;
              const isCorrect = opt === roundData.correctAnswer;
              let bg = 'rgba(30, 41, 59, 0.8)';
              let border = '1px solid rgba(255, 255, 255, 0.15)';

              if (selectedAnswer !== null) {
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
                  onClick={() => handleSelect(opt)}
                  disabled={selectedAnswer !== null}
                  style={{
                    padding: '14px 18px',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    textAlign: 'left',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: bg,
                    border,
                    color: '#ffffff',
                    cursor: selectedAnswer === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{opt}</span>
                  {selectedAnswer !== null && isCorrect && <CheckCircle2 size={20} color="#34d399" />}
                  {selectedAnswer !== null && isSelected && !isCorrect && <AlertCircle size={20} color="#f87171" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
