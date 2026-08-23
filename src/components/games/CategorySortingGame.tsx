import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { DifficultyLevel } from '../../types';

interface CategorySortingGameProps {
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

interface SortItem {
  id: number;
  name: string;
  icon: string;
  correctBasket: 'fruits' | 'flowers' | 'kitchen';
}

const ITEMS_TO_SORT: SortItem[] = [
  { id: 1, name: 'Golden Mango', icon: '🥭', correctBasket: 'fruits' },
  { id: 2, name: 'Pink Lotus Blossom', icon: '🌸', correctBasket: 'flowers' },
  { id: 3, name: 'Ceramic Teapot', icon: '🫖', correctBasket: 'kitchen' },
  { id: 4, name: 'Sweet Red Apple', icon: '🍎', correctBasket: 'fruits' },
  { id: 5, name: 'Golden Sunflower', icon: '🌻', correctBasket: 'flowers' },
  { id: 6, name: 'Stainless Steel Spoon', icon: '🥄', correctBasket: 'kitchen' }
];

const BASKETS = [
  { id: 'fruits', name: 'Fresh Fruits Basket', icon: '🍎' },
  { id: 'flowers', name: 'Garden Flowers', icon: '🌸' },
  { id: 'kitchen', name: 'Kitchen Utensils', icon: '🫖' }
];

export const CategorySortingGame: React.FC<CategorySortingGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const [index, setIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Where does this item belong? Tap the matching basket.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const currentItem = ITEMS_TO_SORT[index];

  const handleBasketTap = (basketId: string) => {
    if (isProcessing) return;
    setIsProcessing(true);

    if (basketId === currentItem.correctBasket) {
      playSound('success');
      setFeedback(`✨ Exactly right! ${currentItem.name} placed into the correct basket.`);

      setTimeout(() => {
        if (index < ITEMS_TO_SORT.length - 1) {
          setIndex((i) => i + 1);
          setFeedback('Where does this item belong? Tap the matching basket.');
          setIsProcessing(false);
        } else {
          const duration = Math.max(12, Math.round((Date.now() - startTime) / 1000));
          const score = Math.max(85, 100 - mistakes * 4);
          onComplete({
            score,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 8),
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Superb cognitive flexibility and everyday category sorting!'
          });
        }
      }, 900);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback(`Not quite. Think about what category ${currentItem.name} fits into.`);
      setTimeout(() => {
        setIsProcessing(false);
      }, 850);
    }
  };

  const progressPercent = Math.round(((index + 1) / ITEMS_TO_SORT.length) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🧺</span>
          <span style={{ fontWeight: 700 }}>Item: {index + 1} of {ITEMS_TO_SORT.length}</span>
        </div>
        <div className="badge badge-primary">Category Sorting</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Current Active Item to Sort */}
      <div
        className="prompt-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-4)'
        }}
      >
        <span className="text-xs" style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Item to Sort
        </span>
        <div
          style={{
            fontSize: 'calc(4rem * var(--font-scale))',
            lineHeight: 1,
            backgroundColor: 'var(--surface)',
            padding: 'var(--space-3)',
            borderRadius: 'var(--radius-xl)',
            border: '2px solid var(--primary-light)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {currentItem.icon}
        </div>
        <h3 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', color: 'var(--text-primary)', fontWeight: 800 }}>
          {currentItem.name}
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

      {/* 3 Baskets */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {BASKETS.map((basket) => (
          <button
            key={basket.id}
            className="choice-button"
            onClick={() => handleBasketTap(basket.id)}
            disabled={isProcessing}
            style={{
              padding: 'calc(var(--space-4) * var(--target-scale))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              gap: 'var(--space-3)'
            }}
          >
            <span style={{ fontSize: 'calc(2.6rem * var(--font-scale))' }}>{basket.icon}</span>
            <span style={{ fontSize: 'calc(1.15rem * var(--font-scale))', fontWeight: 700 }}>
              {basket.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
