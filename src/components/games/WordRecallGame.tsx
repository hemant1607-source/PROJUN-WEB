import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface WordRecallGameProps {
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

const QUESTIONS = [
  {
    id: 1,
    prompt: 'Which word is most closely associated with "Morning Wellness"?',
    options: [
      { text: 'Gentle Stroll & Warm Tea', icon: '☕', correct: true },
      { text: 'Office Stapler', icon: '📎', correct: false },
      { text: 'Car Engine', icon: '🚗', correct: false },
      { text: 'Construction Drill', icon: '🔨', correct: false }
    ]
  },
  {
    id: 2,
    prompt: 'Choose the word that belongs in a "Peaceful Garden":',
    options: [
      { text: 'Traffic Signal', icon: '🚦', correct: false },
      { text: 'Blooming Jasmine & Songbirds', icon: '🌸', correct: true },
      { text: 'Factory Chimney', icon: '🏭', correct: false },
      { text: 'Computer Keyboard', icon: '⌨️', correct: false }
    ]
  },
  {
    id: 3,
    prompt: 'Which item is traditionally shared during a "Family Celebration"?',
    options: [
      { text: 'Screwdriver Set', icon: '🪛', correct: false },
      { text: 'Delicious Homemade Sweets & Sweets', icon: '🪔', correct: true },
      { text: 'Telephone Wire', icon: '🔌', correct: false },
      { text: 'Sandpaper', icon: '📦', correct: false }
    ]
  }
];

export const WordRecallGame: React.FC<WordRecallGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Read the prompt and tap the word that best belongs.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const currentQ = QUESTIONS[index];

  const handleSelect = (idx: number, isCorrect: boolean) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelected(idx);

    if (isCorrect) {
      playSound('success');
      setFeedback('✨ Outstanding! That is the perfect semantic match.');

      setTimeout(() => {
        if (index < QUESTIONS.length - 1) {
          setIndex((i) => i + 1);
          setSelected(null);
          setFeedback('Read the prompt and tap the word that best belongs.');
          setIsProcessing(false);
        } else {
          const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
          const score = Math.max(80, 100 - mistakes * 6);
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 10),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Superb vocabulary recall and category comprehension!'
          });
        }
      }, 950);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Not quite. Take a breath and choose another option.');
      setTimeout(() => {
        setSelected(null);
        setIsProcessing(false);
      }, 900);
    }
  };

  const progressPercent = Math.round(((index + 1) / QUESTIONS.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>📖</span>
          <span style={{ fontWeight: 700 }}>Question: {index + 1} of {QUESTIONS.length}</span>
        </div>
        <div className="badge badge-primary">Semantic Focus</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="prompt-card">
        <h3 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', color: 'var(--text-primary)', lineHeight: 1.4 }}>
          {currentQ.prompt}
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
        {currentQ.options.map((opt, idx) => {
          let btnClass = 'choice-button';
          if (selected === idx) {
            btnClass += opt.correct ? ' correct' : ' wrong-gentle';
          }
          return (
            <button
              key={idx}
              className={btnClass}
              onClick={() => handleSelect(idx, opt.correct)}
              disabled={isProcessing}
            >
              <span style={{ fontSize: 'calc(2.2rem * var(--font-scale))', flexShrink: 0 }}>
                {opt.icon}
              </span>
              <span>{opt.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
