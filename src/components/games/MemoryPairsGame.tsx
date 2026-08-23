import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Check, Sparkles } from 'lucide-react';

interface MemoryPairsGameProps {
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

const ICONS = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍍', '🥑', '🍉'];

interface CardItem {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryPairsGame: React.FC<MemoryPairsGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const pairCount = difficulty === 'beginner' ? 2 : difficulty === 'easy' ? 3 : difficulty === 'moderate' ? 4 : 6;
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());
  const [isPreviewing, setIsPreviewing] = useState(true);

  // Initialize deck
  useEffect(() => {
    const selectedIcons = ICONS.slice(0, pairCount);
    const deck: CardItem[] = [];
    selectedIcons.forEach((icon, idx) => {
      deck.push({ id: idx * 2, icon, isFlipped: true, isMatched: false });
      deck.push({ id: idx * 2 + 1, icon, isFlipped: true, isMatched: false });
    });

    // Shuffle
    const shuffled = deck.sort(() => Math.random() - 0.5);
    setCards(shuffled);

    // Initial brief preview (3 seconds)
    const timer = setTimeout(() => {
      setCards((prev) => prev.map((c) => ({ ...c, isFlipped: false })));
      setIsPreviewing(false);
      speak('Cards are hidden. Tap to find the matching pairs.');
    }, 3000);

    return () => clearTimeout(timer);
  }, [pairCount]);

  const handleCardClick = (card: CardItem) => {
    if (isPreviewing || card.isFlipped || card.isMatched || selectedIds.length >= 2) return;

    playSound('tap');
    const newSelected = [...selectedIds, card.id];
    setSelectedIds(newSelected);

    setCards((prev) => prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c)));

    if (newSelected.length === 2) {
      const [firstId, secondId] = newSelected;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.icon === secondCard.icon) {
        // Matched
        setTimeout(() => {
          playSound('success');
          setCards((prev) => {
            const updated = prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            );
            // Check if all matched
            if (updated.every((c) => c.isMatched)) {
              finishGame(updated, mistakes);
            }
            return updated;
          });
          setSelectedIds([]);
        }, 500);
      } else {
        // Mismatch
        setMistakes((m) => m + 1);
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c))
          );
          setSelectedIds([]);
        }, 1000);
      }
    }
  };

  const finishGame = (finalCards: CardItem[], finalMistakes: number) => {
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    const totalMoves = pairCount + finalMistakes;
    const accuracy = Math.round((pairCount / Math.max(1, totalMoves)) * 100);
    const score = Math.max(50, Math.min(100, Math.round(accuracy - finalMistakes * 3)));

    onComplete({
      score,
      maxScore: 100,
      accuracy,
      durationSeconds,
      mistakes: finalMistakes,
      feedbackMessage:
        finalMistakes === 0
          ? 'Flawless visual memory! You matched all pairs perfectly.'
          : 'Wonderful recall! You successfully found all matching pairs.'
    });
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      {isPreviewing && (
        <div
          style={{
            marginBottom: 'var(--space-4)',
            color: '#38bdf8',
            fontSize: '1.1rem',
            fontWeight: 700
          }}
        >
          👀 Memorize the cards...
        </div>
      )}

      {!isPreviewing && (
        <div
          style={{
            marginBottom: 'var(--space-4)',
            color: 'var(--text-secondary)',
            fontSize: '1rem'
          }}
        >
          Tap cards to find the matching pairs
        </div>
      )}

      {/* Grid of Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${pairCount <= 3 ? 3 : 4}, 1fr)`,
          gap: '12px',
          maxWidth: '440px',
          margin: '0 auto'
        }}
      >
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleCardClick(card)}
            disabled={card.isMatched || isPreviewing}
            style={{
              height: '90px',
              fontSize: '2.5rem',
              borderRadius: 'var(--radius-lg)',
              border: card.isMatched
                ? '2px solid #34d399'
                : card.isFlipped
                ? '2px solid #6366f1'
                : '2px solid rgba(255, 255, 255, 0.15)',
              backgroundColor: card.isMatched
                ? 'rgba(52, 211, 153, 0.25)'
                : card.isFlipped
                ? 'rgba(99, 102, 241, 0.35)'
                : 'rgba(30, 41, 59, 0.8)',
              color: '#ffffff',
              cursor: card.isMatched || isPreviewing ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
              boxShadow: card.isMatched ? '0 0 16px rgba(52, 211, 153, 0.4)' : 'none'
            }}
          >
            {card.isFlipped || card.isMatched ? card.icon : '❓'}
          </button>
        ))}
      </div>
    </div>
  );
};
