import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Check, ArrowRight, RotateCcw } from 'lucide-react';

interface SimpleRoutineOrderGameProps {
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

interface RoutineStep {
  id: number;
  order: number;
  label: string;
  icon: string;
}

const ROUTINES_DATA: { title: string; steps: RoutineStep[] }[] = [
  {
    title: 'Morning Routine',
    steps: [
      { id: 1, order: 1, label: 'Wake up with the Sun', icon: '🌅' },
      { id: 2, order: 2, label: 'Brush teeth & freshen up', icon: '🪥' },
      { id: 3, order: 3, label: 'Enjoy warm breakfast', icon: '🥣' },
      { id: 4, order: 4, label: 'Take a gentle morning walk', icon: '🚶' }
    ]
  },
  {
    title: 'Making a Cup of Tea',
    steps: [
      { id: 10, order: 1, label: 'Boil fresh water in kettle', icon: '🫖' },
      { id: 11, order: 2, label: 'Add aromatic tea leaves', icon: '🍃' },
      { id: 12, order: 3, label: 'Pour hot water into cup', icon: '☕' },
      { id: 13, order: 4, label: 'Sip and relax peacefully', icon: '🌸' }
    ]
  }
];

export const SimpleRoutineOrderGame: React.FC<SimpleRoutineOrderGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const routine = ROUTINES_DATA[0];
  const [shuffledSteps, setShuffledSteps] = useState<RoutineStep[]>([]);
  const [orderedSteps, setOrderedSteps] = useState<RoutineStep[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const shuffled = [...routine.steps].sort(() => Math.random() - 0.5);
    setShuffledSteps(shuffled);
    speak(`Arrange the steps of ${routine.title} in order from first to last.`);
  }, []);

  const handleSelectStep = (step: RoutineStep) => {
    if (isFinished || orderedSteps.some((s) => s.id === step.id)) return;

    playSound('tap');
    const nextOrdered = [...orderedSteps, step];
    setOrderedSteps(nextOrdered);

    if (nextOrdered.length === routine.steps.length) {
      setIsFinished(true);
      let correctMatches = 0;
      nextOrdered.forEach((s, idx) => {
        if (s.order === idx + 1) correctMatches++;
      });

      const accuracy = Math.round((correctMatches / routine.steps.length) * 100);
      const isPerfect = correctMatches === routine.steps.length;
      const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));

      if (isPerfect) {
        playSound('success');
        speak('Well done! You arranged the daily routine perfectly.');
      } else {
        playSound('tap');
        setMistakes((m) => m + 1);
        speak(`You placed ${correctMatches} of the steps in the right order.`);
      }

      setTimeout(() => {
        onComplete({
          score: accuracy,
          maxScore: 100,
          accuracy,
          durationSeconds,
          mistakes: isPerfect ? 0 : 1,
          feedbackMessage: isPerfect
            ? 'Smooth routine logic! You ordered daily activities seamlessly.'
            : 'Good practice! Daily sequence exercises keep routine habits strong.'
        });
      }, 2500);
    }
  };

  const handleReset = () => {
    playSound('tap');
    setOrderedSteps([]);
    setIsFinished(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
        {routine.title}
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: 'var(--space-5)' }}>
        Tap each step in the order they happen (1st to 4th):
      </p>

      {/* Ordered Slots */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '440px', margin: '0 auto var(--space-6) auto' }}>
        {Array.from({ length: routine.steps.length }).map((_, idx) => {
          const placed = orderedSteps[idx];
          const isCorrect = isFinished && placed?.order === idx + 1;
          const isWrong = isFinished && placed && placed.order !== idx + 1;

          let bg = 'rgba(15, 23, 42, 0.6)';
          let border = '2px dashed rgba(255, 255, 255, 0.2)';

          if (isFinished) {
            if (isCorrect) {
              bg = 'rgba(52, 211, 153, 0.2)';
              border = '2px solid #34d399';
            } else if (isWrong) {
              bg = 'rgba(248, 113, 113, 0.2)';
              border = '2px solid #f87171';
            }
          } else if (placed) {
            bg = 'rgba(99, 102, 241, 0.25)';
            border = '2px solid var(--primary)';
          }

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: bg,
                border,
                minHeight: '52px',
                textAlign: 'left'
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.85rem'
                }}
              >
                {idx + 1}
              </div>

              {placed ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                  <span style={{ fontSize: '1.6rem' }}>{placed.icon}</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff' }}>{placed.label}</span>
                </div>
              ) : (
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                  Tap a card below for Step {idx + 1}...
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Available Shuffled Cards */}
      {!isFinished && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '440px', margin: '0 auto' }}>
          {shuffledSteps.map((step) => {
            const isPlaced = orderedSteps.some((s) => s.id === step.id);
            if (isPlaced) return null;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStep(step)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'rgba(30, 41, 59, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'transform 0.1s ease'
                }}
              >
                <span style={{ fontSize: '1.8rem' }}>{step.icon}</span>
                <span style={{ fontSize: '1rem', fontWeight: 600 }}>{step.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {!isFinished && orderedSteps.length > 0 && (
        <button
          type="button"
          className="btn btn-ghost"
          onClick={handleReset}
          style={{ marginTop: 'var(--space-4)', fontSize: '0.85rem' }}
        >
          <RotateCcw size={16} />
          <span>Reset Order</span>
        </button>
      )}
    </div>
  );
};
