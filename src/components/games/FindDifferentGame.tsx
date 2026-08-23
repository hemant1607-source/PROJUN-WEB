import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface FindDifferentGameProps {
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

interface PuzzleRound {
  commonIcon: string;
  differentIcon: string;
  hint: string;
}

const PUZZLES: PuzzleRound[] = [
  { commonIcon: '🔵', differentIcon: '🔴', hint: 'Find the red circle among the blue circles' },
  { commonIcon: '🌻', differentIcon: '🌹', hint: 'Find the red rose among the sunflowers' },
  { commonIcon: '🐱', differentIcon: '🐶', hint: 'Find the puppy among the kittens' },
  { commonIcon: '🍵', differentIcon: '☕', hint: 'Find the coffee cup among the green tea cups' },
  { commonIcon: '⭐', differentIcon: '✨', hint: 'Find the sparkling star among the gold stars' }
];

export const FindDifferentGame: React.FC<FindDifferentGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const totalRounds = 4;
  const gridCount = difficulty === 'beginner' ? 4 : difficulty === 'easy' ? 6 : difficulty === 'moderate' ? 9 : 12;
  const [currentRound, setCurrentRound] = useState(0);
  const [items, setItems] = useState<{ id: number; icon: string; isDifferent: boolean }[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [startTime] = useState(Date.now());
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const puzzle = PUZZLES[currentRound % PUZZLES.length];

  useEffect(() => {
    const diffIndex = Math.floor(Math.random() * gridCount);
    const newItems = Array.from({ length: gridCount }).map((_, i) => ({
      id: i,
      icon: i === diffIndex ? puzzle.differentIcon : puzzle.commonIcon,
      isDifferent: i === diffIndex
    }));
    setItems(newItems);
    setSelectedIdx(null);
    speak(puzzle.hint);
  }, [currentRound, gridCount]);

  const handleTap = (index: number, isDifferent: boolean) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(index);

    if (isDifferent) {
      playSound('success');
      setScore((s) => s + 25);
      speak('Spot on! You found it.');
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak('That is one of the matching ones. Try to find the unique one.');
    }

    setTimeout(() => {
      if (currentRound + 1 < totalRounds) {
        setCurrentRound((r) => r + 1);
      } else {
        const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
        const finalScore = Math.min(100, score + (isDifferent ? 25 : 0));
        const accuracy = Math.round((finalScore / 100) * 100);

        onComplete({
          score: finalScore,
          maxScore: 100,
          accuracy,
          durationSeconds,
          mistakes,
          feedbackMessage:
            finalScore >= 80
              ? 'Incredible visual acuity! You spotted every different object swiftly.'
              : 'Well done! Your visual scanning and attention are sharpening.'
        });
      }
    }, 1500);
  };

  const cols = gridCount <= 4 ? 2 : gridCount <= 6 ? 3 : gridCount <= 9 ? 3 : 4;

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
        Round {currentRound + 1} of {totalRounds}
      </div>

      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
        Which one is different?
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: '12px',
          maxWidth: cols <= 2 ? '240px' : cols === 3 ? '340px' : '440px',
          margin: '0 auto'
        }}
      >
        {items.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          let border = '1px solid rgba(255, 255, 255, 0.15)';
          let bg = 'rgba(30, 41, 59, 0.8)';

          if (selectedIdx !== null) {
            if (item.isDifferent) {
              border = '2px solid #34d399';
              bg = 'rgba(52, 211, 153, 0.3)';
            } else if (isSelected && !item.isDifferent) {
              border = '2px solid #f87171';
              bg = 'rgba(248, 113, 113, 0.3)';
            }
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTap(idx, item.isDifferent)}
              disabled={selectedIdx !== null}
              style={{
                height: gridCount <= 6 ? '90px' : '75px',
                fontSize: gridCount <= 6 ? '3rem' : '2.5rem',
                borderRadius: 'var(--radius-lg)',
                border,
                backgroundColor: bg,
                cursor: selectedIdx === null ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.1s ease'
              }}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
};
