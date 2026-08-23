import React, { useState, useEffect, useRef } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { soundService } from '../../services/soundService';
import { DifficultyLevel } from '../../types';

interface SequenceMemoryGameProps {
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

interface Pad {
  id: number;
  label: string;
  icon: string;
  colorClass: string;
}

const PADS: Pad[] = [
  { id: 0, label: 'Teal Blossom', icon: '🌸', colorClass: 'pad-teal' },
  { id: 1, label: 'Sky Breeze', icon: '🌊', colorClass: 'pad-blue' },
  { id: 2, label: 'Golden Sun', icon: '☀️', colorClass: 'pad-amber' },
  { id: 3, label: 'Lavender Garden', icon: '🌿', colorClass: 'pad-purple' }
];

export const SequenceMemoryGame: React.FC<SequenceMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { settings, playSound } = useAccessibility();
  const [round, setRound] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [isShowingSequence, setIsShowingSequence] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Watch carefully...');
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState<number>(Date.now());
  const isCancelledRef = useRef(false);

  const targetRounds = difficulty === 'beginner' ? 3 : difficulty === 'advanced' ? 5 : 4;

  const playRoundSequence = (currentRound: number) => {
    setIsShowingSequence(true);
    setStatusMessage('👀 Watch the soothing light pattern...');
    setPlayerIndex(0);

    const seqLength = currentRound + 1;
    const newSeq: number[] = [];
    for (let i = 0; i < seqLength; i++) {
      newSeq.push(Math.floor(Math.random() * 4));
    }
    setSequence(newSeq);

    newSeq.forEach((padIndex, step) => {
      setTimeout(() => {
        if (isCancelledRef.current) return;
        setActivePad(padIndex);
        soundService.playSequenceTone(padIndex, settings.soundEffects);

        setTimeout(() => {
          if (isCancelledRef.current) return;
          setActivePad(null);

          if (step === newSeq.length - 1) {
            setTimeout(() => {
              if (isCancelledRef.current) return;
              setIsShowingSequence(false);
              setStatusMessage('👉 Your turn! Tap the colors in the same order.');
            }, 300);
          }
        }, 550);
      }, (step + 1) * 900);
    });
  };

  useEffect(() => {
    isCancelledRef.current = false;
    playRoundSequence(1);
    return () => {
      isCancelledRef.current = true;
    };
  }, [difficulty]);

  const handlePadClick = (padId: number) => {
    if (isShowingSequence) return;

    setActivePad(padId);
    soundService.playSequenceTone(padId, settings.soundEffects);
    setTimeout(() => setActivePad(null), 250);

    if (padId === sequence[playerIndex]) {
      const nextIndex = playerIndex + 1;
      setPlayerIndex(nextIndex);

      if (nextIndex === sequence.length) {
        playSound('success');
        if (round < targetRounds) {
          setStatusMessage('🎉 Great job! Preparing next level...');
          setIsShowingSequence(true);
          const nextRound = round + 1;
          setRound(nextRound);
          setTimeout(() => {
            playRoundSequence(nextRound);
          }, 1200);
        } else {
          setStatusMessage('🌟 Fantastic memory! You completed all rounds!');
          const totalDuration = Math.max(15, Math.round((Date.now() - startTime) / 1000));
          const calculatedScore = Math.max(80, 100 - mistakes * 5);
          onComplete({
            score: calculatedScore,
            maxScore: 100,
            accuracy: Math.max(80, 100 - mistakes * 8),
            durationSeconds: totalDuration,
            mistakes,
            feedbackMessage: 'Superb concentration and sequence recall! Your working memory is strong.'
          });
        }
      }
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setStatusMessage('Not quite. Let us watch the pattern again together.');
      setIsShowingSequence(true);
      setTimeout(() => {
        playRoundSequence(round);
      }, 1000);
    }
  };

  const progressPercent = Math.round(((round - 1 + playerIndex / (sequence.length || 1)) / targetRounds) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>🎵</span>
          <span style={{ fontWeight: 700 }}>Round: {round} of {targetRounds}</span>
        </div>
        <div className="badge badge-primary">Step {playerIndex} / {sequence.length}</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div
        style={{
          backgroundColor: isShowingSequence ? 'var(--secondary-light)' : 'var(--primary-surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-3) var(--space-4)',
          textAlign: 'center',
          fontWeight: 700,
          color: isShowingSequence ? 'var(--secondary-hover)' : 'var(--primary-hover)',
          fontSize: 'calc(1.05rem * var(--font-scale))'
        }}
      >
        {statusMessage}
      </div>

      <div className="pattern-grid">
        {PADS.map((pad) => (
          <button
            key={pad.id}
            className={`pattern-pad ${pad.colorClass} ${activePad === pad.id ? 'active-glow' : ''}`}
            onClick={() => handlePadClick(pad.id)}
            disabled={isShowingSequence}
            aria-label={`${pad.label} pad`}
            style={{
              cursor: isShowingSequence ? 'not-allowed' : 'pointer',
              opacity: isShowingSequence && activePad !== pad.id ? 0.75 : 1
            }}
          >
            <span style={{ fontSize: 'calc(2.5rem * var(--font-scale))' }}>{pad.icon}</span>
            <span>{pad.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
