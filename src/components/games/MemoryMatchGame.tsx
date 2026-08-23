import React, { useState, useEffect } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface MemoryMatchGameProps {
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

interface CardItem {
  id: number;
  pairId: number;
  icon: string;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const ALL_PAIRS = [
  { icon: '🌸', label: 'Lotus' },
  { icon: '🍎', label: 'Apple' },
  { icon: '🐦', label: 'Sparrow' },
  { icon: '🌻', label: 'Sunflower' },
  { icon: '🍇', label: 'Grapes' },
  { icon: '🦋', label: 'Butterfly' },
  { icon: '🥭', label: 'Mango' },
  { icon: '🌿', label: 'Tulsi Leaf' }
];

export const MemoryMatchGame: React.FC<MemoryMatchGameProps> = ({ difficulty, onComplete }) => {
  const { playSound } = useAccessibility();
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);
  const [encouragement, setEncouragement] = useState('Take your time and enjoy matching the pairs.');

  // Pair count scales with difficulty (4 pairs for beginner, 6 for easy/moderate, 8 for advanced)
  const pairCount = difficulty === 'beginner' ? 4 : difficulty === 'advanced' ? 8 : 6;
  const activePairs = ALL_PAIRS.slice(0, pairCount);

  useEffect(() => {
    const deck: CardItem[] = [];
    activePairs.forEach((item, index) => {
      deck.push({ id: index * 2, pairId: index, icon: item.icon, label: item.label, isFlipped: false, isMatched: false });
      deck.push({ id: index * 2 + 1, pairId: index, icon: item.icon, label: item.label, isFlipped: false, isMatched: false });
    });
    setCards(deck.sort(() => Math.random() - 0.5));
  }, [difficulty]);

  const handleCardClick = (id: number) => {
    if (isProcessing) return;
    const clickedCard = cards.find((c) => c.id === id);
    if (!clickedCard || clickedCard.isFlipped || clickedCard.isMatched) return;

    playSound('flip');
    const updatedCards = cards.map((c) => (c.id === id ? { ...c, isFlipped: true } : c));
    setCards(updatedCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsProcessing(true);
      setMoves((m) => m + 1);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId)!;
      const secondCard = clickedCard;

      if (firstCard.pairId === secondCard.pairId) {
        playSound('success');
        setEncouragement('✨ Wonderful match! Well done.');

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c))
          );
          setFlippedCards([]);
          setIsProcessing(false);

          const nextMatched = matchedCount + 1;
          setMatchedCount(nextMatched);

          if (nextMatched === activePairs.length) {
            const totalDuration = Math.max(12, Math.round((Date.now() - startTime) / 1000));
            const calculatedAccuracy = Math.max(70, Math.round((activePairs.length / (moves + 1)) * 100));
            const score = Math.min(100, Math.max(75, 100 - mistakes * 4));

            onComplete({
              score,
              maxScore: 100,
              accuracy: Math.min(100, calculatedAccuracy),
              durationSeconds: totalDuration,
              mistakes,
              feedbackMessage: 'Outstanding memory retention! Your visual recall and spatial focus are sharp.'
            });
          }
        }, 400);
      } else {
        playSound('tryAgain');
        setMistakes((mis) => mis + 1);
        setEncouragement('Not quite. Let us try the next cards!');

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c))
          );
          setFlippedCards([]);
          setIsProcessing(false);
        }, 900);
      }
    }
  };

  const progressPercent = Math.round((matchedCount / activePairs.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🧠</span>
          <span style={{ fontWeight: 700 }}>Pairs: {matchedCount} / {activePairs.length}</span>
        </div>
        <div className="badge badge-primary">Moves: {moves}</div>
      </div>

      <div className="progress-bar-bg" aria-label="Game progress">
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
        {encouragement}
      </div>

      <div className="memory-grid" role="grid" aria-label="Memory card matching board">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`memory-card-container ${card.isFlipped ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
            onClick={() => handleCardClick(card.id)}
            role="gridcell"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardClick(card.id);
              }
            }}
            aria-label={card.isFlipped || card.isMatched ? `${card.label} card` : 'Hidden memory card'}
          >
            <div className="memory-card-inner">
              <div className="memory-card-front">
                <span>🌱</span>
              </div>
              <div className="memory-card-back">
                <span>{card.icon}</span>
                <span className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '2px' }}>
                  {card.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
