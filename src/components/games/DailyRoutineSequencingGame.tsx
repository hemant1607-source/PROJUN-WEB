import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface DailyRoutineSequencingGameProps {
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

interface StepItem {
  id: number;
  order: number;
  text: string;
  icon: string;
}

const ROUTINE_STORY = {
  title: 'Brewing Morning Ginger Tea ☕',
  description: 'Tap each step in the correct chronological order from start to finish:',
  steps: [
    { id: 1, order: 1, text: 'Boil fresh water in the kettle', icon: '🫖' },
    { id: 2, order: 2, text: 'Add tea leaves & crushed ginger', icon: '🌿' },
    { id: 3, order: 3, text: 'Pour warm tea into your favourite cup', icon: '☕' },
    { id: 4, order: 4, text: 'Sit comfortably and enjoy morning sips', icon: '☀️' }
  ]
};

export const DailyRoutineSequencingGame: React.FC<DailyRoutineSequencingGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [shuffledSteps] = useState<StepItem[]>(() => [...ROUTINE_STORY.steps].sort(() => Math.random() - 0.5));
  const [selectedSteps, setSelectedSteps] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('What is the very first step in making morning tea?');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStepTap = (step: StepItem) => {
    if (isProcessing || selectedSteps.includes(step.id)) return;
    setIsProcessing(true);

    const nextStepOrder = selectedSteps.length + 1;
    if (step.order === nextStepOrder) {
      playSound('success');
      const updatedSelected = [...selectedSteps, step.id];
      setSelectedSteps(updatedSelected);

      if (updatedSelected.length === ROUTINE_STORY.steps.length) {
        // Complete!
        setFeedback('✨ Splendid! You arranged the entire morning routine in perfect order.');
        const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
        const score = Math.max(85, 100 - mistakes * 5);
        setTimeout(() => {
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 8),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Superb executive planning and temporal sequencing skills!'
          });
        }, 900);
      } else {
        setFeedback(`Step ${nextStepOrder} placed correctly! What comes next?`);
        setIsProcessing(false);
      }
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite the next step. Think about what happens earlier.');
      setTimeout(() => {
        setIsProcessing(false);
      }, 800);
    }
  };

  const progressPercent = Math.round((selectedSteps.length / ROUTINE_STORY.steps.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>⏰</span>
          <span style={{ fontWeight: 700 }}>Step {selectedSteps.length} of {ROUTINE_STORY.steps.length}</span>
        </div>
        <div className="badge badge-primary">Temporal Sequencing</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="prompt-card">
        <h3 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', color: 'var(--text-primary)', marginBottom: '4px' }}>
          {ROUTINE_STORY.title}
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {ROUTINE_STORY.description}
        </p>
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

      {/* Steps Choices */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {shuffledSteps.map((step) => {
          const isSelected = selectedSteps.includes(step.id);
          const selectedOrderIndex = selectedSteps.indexOf(step.id);

          return (
            <button
              key={step.id}
              className={`choice-button ${isSelected ? 'correct' : ''}`}
              onClick={() => handleStepTap(step)}
              disabled={isSelected || isProcessing}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 'var(--space-3) var(--space-4)',
                opacity: isSelected ? 0.9 : 1
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <span style={{ fontSize: 'calc(2.2rem * var(--font-scale))' }}>{step.icon}</span>
                <span style={{ fontSize: 'calc(1.05rem * var(--font-scale))' }}>{step.text}</span>
              </div>

              {isSelected && (
                <span className="badge badge-success" style={{ fontSize: '0.85rem' }}>
                  Step {selectedOrderIndex + 1} ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
