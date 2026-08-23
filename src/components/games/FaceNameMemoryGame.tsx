import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface FaceNameMemoryGameProps {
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

interface Character {
  id: number;
  name: string;
  avatar: string;
  role: string;
}

const CHARACTERS_POOL: Character[] = [
  { id: 1, name: 'Arun', avatar: '👨‍🦳', role: 'Gardener' },
  { id: 2, name: 'Meena', avatar: '👩', role: 'Teacher' },
  { id: 3, name: 'Ravi', avatar: '👨', role: 'Doctor' },
  { id: 4, name: 'Shanti', avatar: '👵', role: 'Musician' },
  { id: 5, name: 'Ananya', avatar: '👩‍🦳', role: 'Artist' }
];

export const FaceNameMemoryGame: React.FC<FaceNameMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const [phase, setPhase] = useState<'memorize' | 'test'>('memorize');
  const [activeGroup, setActiveGroup] = useState<Character[]>([]);
  const [targetChar, setTargetChar] = useState<Character | null>(null);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    // Select 3 random characters
    const shuffled = [...CHARACTERS_POOL].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, 3);
    setActiveGroup(chosen);
    setTargetChar(chosen[Math.floor(Math.random() * chosen.length)]);

    speak('Meet your friendly companions. Remember their faces and names.');

    const timer = setTimeout(() => {
      setPhase('test');
      speak("What is this person's name?");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleSelectName = (name: string) => {
    if (selectedName !== null || !targetChar) return;
    setSelectedName(name);

    const isCorrect = name === targetChar.name;
    if (isCorrect) {
      playSound('success');
      speak(`Yes, that is ${targetChar.name}!`);
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak(`This friendly face is ${targetChar.name}.`);
    }

    setTimeout(() => {
      const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      const accuracy = isCorrect ? 100 : 50;
      const score = isCorrect ? 100 : 50;

      onComplete({
        score,
        maxScore: 100,
        accuracy,
        durationSeconds,
        mistakes: isCorrect ? 0 : 1,
        feedbackMessage: isCorrect
          ? `Warm reminiscence! You remembered ${targetChar.name}'s name immediately.`
          : 'Good effort! Face and name associations keep social connections bright.'
      });
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      {phase === 'memorize' && (
        <div>
          <div style={{ color: '#38bdf8', fontWeight: 700, fontSize: '1.15rem', marginBottom: 'var(--space-4)' }}>
            👀 Remember these friends and their names:
          </div>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              maxWidth: '460px',
              margin: '0 auto'
            }}
          >
            {activeGroup.map((char) => (
              <div
                key={char.id}
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-5)',
                  minWidth: '110px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '3.8rem', marginBottom: '4px' }}>{char.avatar}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>{char.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{char.role}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'test' && targetChar && (
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
            What is this person's name?
          </h3>

          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              border: '2px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-6)',
              display: 'inline-block',
              marginBottom: 'var(--space-6)'
            }}
          >
            <div style={{ fontSize: '4.8rem' }}>{targetChar.avatar}</div>
          </div>

          {/* Name Choices */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              maxWidth: '440px',
              margin: '0 auto'
            }}
          >
            {activeGroup.map((char) => {
              const isSelected = selectedName === char.name;
              const isCorrect = char.name === targetChar.name;

              let bg = 'rgba(30, 41, 59, 0.85)';
              let border = '1px solid rgba(255, 255, 255, 0.15)';

              if (selectedName !== null) {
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
                  key={char.id}
                  type="button"
                  onClick={() => handleSelectName(char.name)}
                  disabled={selectedName !== null}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: bg,
                    border,
                    color: '#ffffff',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    cursor: selectedName === null ? 'pointer' : 'default',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {char.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
