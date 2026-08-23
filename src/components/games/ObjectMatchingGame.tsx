import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface ObjectMatchingGameProps {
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

const OBJECT_PAIRS = [
  {
    target: { name: 'Ceramic Teapot', icon: '🫖' },
    prompt: 'Which item naturally pairs with a warm teapot?',
    correct: { name: 'Tea Cup & Saucer', icon: '☕' },
    distractors: [
      { name: 'Iron Anvil', icon: '⚓' },
      { name: 'Torch', icon: '🔦' },
      { name: 'Padlock', icon: '🔒' }
    ]
  },
  {
    target: { name: 'Heavy Door Lock', icon: '🔒' },
    prompt: 'What tool is used to open this locked door?',
    correct: { name: 'Golden Brass Key', icon: '🔑' },
    distractors: [
      { name: 'Scissors', icon: '✂️' },
      { name: 'Spoon', icon: '🥄' },
      { name: 'Comb', icon: '🪮' }
    ]
  },
  {
    target: { name: 'Writing Fountain Pen', icon: '✒️' },
    prompt: 'What do we write our cherished daily notes inside?',
    correct: { name: 'Lined Journal Notebook', icon: '📓' },
    distractors: [
      { name: 'Water Pitcher', icon: '🏺' },
      { name: 'Umbrella', icon: '☂️' },
      { name: 'Hammer', icon: '🔨' }
    ]
  }
];

export const ObjectMatchingGame: React.FC<ObjectMatchingGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Find the object that naturally pairs with the item above.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const current = OBJECT_PAIRS[index];
  const allChoices = [current.correct, ...current.distractors].sort(() => Math.random() - 0.5);

  const handleSelect = (choice: { name: string; icon: string }) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelected(choice.name);

    if (choice.name === current.correct.name) {
      playSound('success');
      setFeedback(`✨ Exactly! ${current.target.name} and ${current.correct.name} belong together.`);

      setTimeout(() => {
        if (index < OBJECT_PAIRS.length - 1) {
          setIndex((i) => i + 1);
          setSelected(null);
          setFeedback('Find the object that naturally pairs with the item above.');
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
            feedbackMessage: 'Wonderful functional association and practical object matching!'
          });
        }
      }, 950);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite. Think about how these everyday items work together.');
      setTimeout(() => {
        setSelected(null);
        setIsProcessing(false);
      }, 900);
    }
  };

  const progressPercent = Math.round(((index + 1) / OBJECT_PAIRS.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🔍</span>
          <span style={{ fontWeight: 700 }}>Pair: {index + 1} of {OBJECT_PAIRS.length}</span>
        </div>
        <div className="badge badge-primary">Functional Association</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Target Item Prompt Card */}
      <div className="prompt-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)' }}>
        <div
          style={{
            fontSize: 'calc(3.8rem * var(--font-scale))',
            backgroundColor: 'var(--surface)',
            width: '90px',
            height: '90px',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)',
            border: '2px solid var(--primary-light)'
          }}
        >
          {current.target.icon}
        </div>
        <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', color: 'var(--text-primary)', textAlign: 'center' }}>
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

      <div className="choice-grid">
        {allChoices.map((choice, i) => {
          let btnClass = 'choice-button';
          if (selected === choice.name) {
            btnClass += choice.name === current.correct.name ? ' correct' : ' wrong-gentle';
          }
          return (
            <button
              key={i}
              className={btnClass}
              onClick={() => handleSelect(choice)}
              disabled={isProcessing}
            >
              <span style={{ fontSize: 'calc(2.4rem * var(--font-scale))', flexShrink: 0 }}>
                {choice.icon}
              </span>
              <span>{choice.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
