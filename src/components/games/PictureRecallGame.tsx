import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface PictureRecallGameProps {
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

interface SceneItem {
  id: string;
  name: string;
  icon: string;
  wasPresent: boolean;
}

const SCENE_DATA = {
  imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
  title: 'Cozy Morning Balcony Garden',
  presentItems: [
    { id: '1', name: 'Jasmine Flower Pot', icon: '🌸', wasPresent: true },
    { id: '2', name: 'Warm Ceramic Teapot', icon: '🫖', wasPresent: true },
    { id: '3', name: 'Reading Book', icon: '📖', wasPresent: true },
    { id: '4', name: 'Ripe Banana', icon: '🍌', wasPresent: true }
  ],
  distractorItems: [
    { id: '5', name: 'Iron Hammer', icon: '🔨', wasPresent: false },
    { id: '6', name: 'Alarm Clock', icon: '⏰', wasPresent: false },
    { id: '7', name: 'Tennis Racket', icon: '🎾', wasPresent: false },
    { id: '8', name: 'Car Keys', icon: '🔑', wasPresent: false }
  ]
};

export const PictureRecallGame: React.FC<PictureRecallGameProps> = ({ difficulty, onComplete }) => {
  const { playSound } = useAccessibility();
  const [phase, setPhase] = useState<'observe' | 'recall'>('observe');
  const [timer, setTimer] = useState(difficulty === 'beginner' ? 8 : 5);
  const [options, setOptions] = useState<SceneItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState<number>(Date.now());
  const [feedback, setFeedback] = useState('Observe this peaceful garden scene carefully...');

  useEffect(() => {
    const allOptions = [...SCENE_DATA.presentItems, ...SCENE_DATA.distractorItems].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  }, []);

  useEffect(() => {
    if (phase === 'observe') {
      const interval = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            clearInterval(interval);
            setPhase('recall');
            setFeedback('Which of these items were present in the morning garden?');
            playSound('tap');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleSelectItem = (item: SceneItem) => {
    if (selectedIds.includes(item.id)) return;

    const nextSelected = [...selectedIds, item.id];
    setSelectedIds(nextSelected);

    if (item.wasPresent) {
      playSound('success');
      setFeedback(`✨ Great recall! ${item.name} was indeed in the garden.`);

      // Check if all present items found
      const foundCount = nextSelected.filter((id) => SCENE_DATA.presentItems.some((p) => p.id === id)).length;
      if (foundCount === SCENE_DATA.presentItems.length) {
        const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
        const score = Math.max(80, 100 - mistakes * 8);
        onComplete({
          score,
          maxScore: 100,
          accuracy: Math.max(75, 100 - mistakes * 12),
          durationSeconds: duration,
          mistakes,
          feedbackMessage: 'Brilliant visual observation and scene detail recall!'
        });
      }
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback(`Not quite, ${item.name} wasn't there. Keep looking for the garden items!`);
    }
  };

  const foundCount = selectedIds.filter((id) => SCENE_DATA.presentItems.some((p) => p.id === id)).length;
  const progressPercent = Math.round((foundCount / SCENE_DATA.presentItems.length) * 100);

  return (
    <div className="game-viewport">
      {/* Top Bar */}
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🖼️</span>
          <span style={{ fontWeight: 700 }}>
            {phase === 'observe' ? `Memorize Scene (${timer}s left)` : `Items Found: ${foundCount} / ${SCENE_DATA.presentItems.length}`}
          </span>
        </div>
        <div className="badge badge-primary">{SCENE_DATA.title}</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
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

      {phase === 'observe' ? (
        <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '3px solid var(--primary-light)' }}>
          <img
            src={SCENE_DATA.imageUrl}
            alt="Garden scene to memorize"
            style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'rgba(15, 23, 42, 0.75)',
              color: '#ffffff',
              padding: 'var(--space-3)',
              display: 'flex',
              justifyContent: 'space-around'
            }}
          >
            {SCENE_DATA.presentItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '1.4rem' }}>{item.icon}</span>
                <span style={{ fontSize: '0.85rem' }}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="choice-grid">
          {options.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            let btnClass = 'choice-button';
            if (isSelected) {
              btnClass += item.wasPresent ? ' correct' : ' wrong-gentle';
            }
            return (
              <button
                key={item.id}
                className={btnClass}
                onClick={() => handleSelectItem(item)}
                disabled={isSelected}
                aria-label={item.name}
              >
                <span style={{ fontSize: 'calc(2.2rem * var(--font-scale))' }}>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
