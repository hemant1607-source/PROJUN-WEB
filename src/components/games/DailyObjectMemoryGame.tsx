import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Check, Sparkles } from 'lucide-react';

interface DailyObjectMemoryGameProps {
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

interface HouseholdItem {
  name: string;
  icon: string;
}

const ITEMS_POOL: HouseholdItem[] = [
  { name: 'Tea Cup', icon: '☕' },
  { name: 'Spoon', icon: '🥄' },
  { name: 'House Key', icon: '🔑' },
  { name: 'Mobile Phone', icon: '📱' },
  { name: 'Book', icon: '📖' },
  { name: 'Wall Clock', icon: '⏰' },
  { name: 'Water Bottle', icon: '🍼' },
  { name: 'Spectacles', icon: '👓' }
];

export const DailyObjectMemoryGame: React.FC<DailyObjectMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const count = difficulty === 'beginner' ? 3 : difficulty === 'easy' ? 3 : difficulty === 'moderate' ? 4 : 5;
  const [shownItems, setShownItems] = useState<HouseholdItem[]>([]);
  const [allChoices, setAllChoices] = useState<HouseholdItem[]>([]);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [phase, setPhase] = useState<'showing' | 'recall' | 'submitted'>('showing');
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const shuffled = [...ITEMS_POOL].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, count);
    setShownItems(chosen);

    // Bank of 6 options (chosen + distractors)
    const options = shuffled.slice(0, 6).sort(() => Math.random() - 0.5);
    setAllChoices(options);

    speak(`Memorize these ${count} everyday objects.`);

    const timer = setTimeout(() => {
      setPhase('recall');
      speak('Which objects were on the table? Tap all the ones you remember.');
    }, 4500);

    return () => clearTimeout(timer);
  }, [count]);

  const toggleSelect = (name: string) => {
    if (phase !== 'recall') return;
    playSound('tap');
    if (selectedNames.includes(name)) {
      setSelectedNames((s) => s.filter((n) => n !== name));
    } else {
      setSelectedNames((s) => [...s, name]);
    }
  };

  const handleSubmit = () => {
    setPhase('submitted');
    const correctNames = shownItems.map((i) => i.name);
    let correctCount = 0;
    let wrongCount = 0;

    selectedNames.forEach((name) => {
      if (correctNames.includes(name)) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const missedCount = correctNames.length - correctCount;
    const accuracy = Math.round((correctCount / correctNames.length) * 100);
    const score = Math.max(0, Math.min(100, accuracy - wrongCount * 15));
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));

    if (score >= 80) {
      playSound('success');
      speak('Great memory! You recalled the household items beautifully.');
    } else {
      playSound('tap');
      speak(`You remembered ${correctCount} of the items correctly.`);
    }

    setTimeout(() => {
      onComplete({
        score,
        maxScore: 100,
        accuracy,
        durationSeconds,
        mistakes: wrongCount + missedCount,
        feedbackMessage:
          score >= 80
            ? 'Superb recall! You recognized your familiar daily items with ease.'
            : 'Good practice! Familiar object recall strengthens everyday memory.'
      });
    }, 2500);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      {phase === 'showing' && (
        <div>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.15rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember these items on the table:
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
            {shownItems.map((item, idx) => (
              <div key={idx} style={{ textAlign: 'center', minWidth: '80px' }}>
                <span style={{ fontSize: '3.2rem', display: 'block' }}>{item.icon}</span>
                <span style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600 }}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(phase === 'recall' || phase === 'submitted') && (
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: 'var(--space-4)' }}>
            Which objects did you see? ({selectedNames.length}/{count} selected)
          </div>

          {/* Large Choice Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              maxWidth: '460px',
              margin: '0 auto var(--space-6) auto'
            }}
          >
            {allChoices.map((item, idx) => {
              const isSelected = selectedNames.includes(item.name);
              const isActuallyCorrect = shownItems.some((s) => s.name === item.name);
              let border = '1px solid rgba(255, 255, 255, 0.15)';
              let bg = 'rgba(30, 41, 59, 0.8)';

              if (phase === 'submitted') {
                if (isActuallyCorrect && isSelected) {
                  border = '2px solid #34d399';
                  bg = 'rgba(52, 211, 153, 0.3)';
                } else if (!isActuallyCorrect && isSelected) {
                  border = '2px solid #f87171';
                  bg = 'rgba(248, 113, 113, 0.3)';
                } else if (isActuallyCorrect && !isSelected) {
                  border = '2px dashed #34d399';
                }
              } else if (isSelected) {
                border = '2px solid var(--primary)';
                bg = 'rgba(99, 102, 241, 0.3)';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleSelect(item.name)}
                  disabled={phase === 'submitted'}
                  style={{
                    padding: '12px 6px',
                    borderRadius: 'var(--radius-lg)',
                    border,
                    backgroundColor: bg,
                    cursor: phase === 'submitted' ? 'default' : 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{ fontSize: '2.5rem' }}>{item.icon}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff' }}>{item.name}</span>
                </button>
              );
            })}
          </div>

          {phase === 'recall' && (
            <button
              type="button"
              className="btn btn-primary btn-hero"
              onClick={handleSubmit}
              disabled={selectedNames.length === 0}
              style={{ width: '100%', maxWidth: '320px' }}
            >
              <Check size={20} />
              <span>CONFIRM CHOICES</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
