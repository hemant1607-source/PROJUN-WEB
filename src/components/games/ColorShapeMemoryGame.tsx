import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface ColorShapeMemoryGameProps {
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

interface ShapeItem {
  id: string;
  shapeName: string;
  colorName: string;
  colorHex: string;
  icon: string;
}

const SHAPES_POOL: ShapeItem[] = [
  { id: 'rc', shapeName: 'Circle', colorName: 'Red', colorHex: '#ef4444', icon: '🔴' },
  { id: 'bs', shapeName: 'Square', colorName: 'Blue', colorHex: '#3b82f6', icon: '🟦' },
  { id: 'yt', shapeName: 'Triangle', colorName: 'Yellow', colorHex: '#eab308', icon: '🔺' },
  { id: 'gd', shapeName: 'Diamond', colorName: 'Green', colorHex: '#10b981', icon: '🔷' },
  { id: 'ps', shapeName: 'Star', colorName: 'Purple', colorHex: '#a855f7', icon: '💜' }
];

export const ColorShapeMemoryGame: React.FC<ColorShapeMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const count = difficulty === 'beginner' ? 3 : difficulty === 'easy' ? 3 : 4;
  const [currentRound, setCurrentRound] = useState(0);
  const [shownShapes, setShownShapes] = useState<ShapeItem[]>([]);
  const [targetShape, setTargetShape] = useState<ShapeItem | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [phase, setPhase] = useState<'memorize' | 'recall'>('memorize');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const shuffled = [...SHAPES_POOL].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, count);
    setShownShapes(chosen);

    const questionTarget = chosen[Math.floor(Math.random() * chosen.length)];
    setTargetShape(questionTarget);

    // Color options
    const allColors = ['Red', 'Blue', 'Yellow', 'Green', 'Purple'];
    const otherColors = allColors.filter((c) => c !== questionTarget.colorName).slice(0, 3);
    const colorChoices = [questionTarget.colorName, ...otherColors].sort(() => Math.random() - 0.5);
    setOptions(colorChoices);
    setSelectedColor(null);
    setPhase('memorize');

    speak('Memorize the shapes and their colors.');

    const timer = setTimeout(() => {
      setPhase('recall');
      speak(`What color was the ${questionTarget.shapeName}?`);
    }, 4000);

    return () => clearTimeout(timer);
  }, [currentRound, count]);

  const handleSelectColor = (color: string) => {
    if (selectedColor !== null || !targetShape) return;
    setSelectedColor(color);

    const isCorrect = color === targetShape.colorName;
    if (isCorrect) {
      playSound('success');
      setScore((s) => s + 34);
      speak(`Yes! The ${targetShape.shapeName} was ${targetShape.colorName}.`);
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak(`The ${targetShape.shapeName} was ${targetShape.colorName}.`);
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
              ? 'Flawless visual feature binding! You recalled shapes and colors with precision.'
              : 'Good visual practice! Color and shape combinations stimulate occipital-parietal pathways.'
        });
      }
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
        Round {currentRound + 1} of 3
      </div>

      {phase === 'memorize' && (
        <div>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.1rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember the color of each shape:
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
              border: '1px solid rgba(255, 255, 255, 0.15)',
              maxWidth: '460px',
              margin: '0 auto'
            }}
          >
            {shownShapes.map((item) => (
              <div key={item.id} style={{ textAlign: 'center', minWidth: '80px' }}>
                <span style={{ fontSize: '3.2rem', display: 'block' }}>{item.icon}</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>
                  {item.colorName} {item.shapeName}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'recall' && targetShape && (
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
            What color was the <span style={{ color: 'var(--primary)' }}>{targetShape.shapeName}</span>?
          </h3>

          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              border: '2px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-5)',
              display: 'inline-block',
              marginBottom: 'var(--space-6)'
            }}
          >
            <span style={{ fontSize: '3.5rem' }}>{targetShape.icon}</span>
          </div>

          {/* Color Options */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
              maxWidth: '440px',
              margin: '0 auto'
            }}
          >
            {options.map((colName, idx) => {
              const isSelected = selectedColor === colName;
              const isCorrect = colName === targetShape.colorName;

              let bg = 'rgba(30, 41, 59, 0.85)';
              let border = '1px solid rgba(255, 255, 255, 0.15)';

              if (selectedColor !== null) {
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
                  key={idx}
                  type="button"
                  onClick={() => handleSelectColor(colName)}
                  disabled={selectedColor !== null}
                  style={{
                    padding: '16px 14px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: bg,
                    border,
                    color: '#ffffff',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    cursor: selectedColor === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{colName}</span>
                  {selectedColor !== null && isCorrect && <CheckCircle2 size={20} color="#34d399" />}
                  {selectedColor !== null && isSelected && !isCorrect && <AlertCircle size={20} color="#f87171" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
