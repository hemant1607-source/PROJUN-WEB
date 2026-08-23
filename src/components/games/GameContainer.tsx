import React, { useState, useEffect } from 'react';
import { GameType, DifficultyLevel, CognitiveDomain } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useAppData } from '../../context/AppDataContext';
import { getGameDisplayName } from '../../services/aiRecommendationService';
import { GameResultModal } from './GameResultModal';

// 12 Original Cognitive Games
import { MemoryMatchGame } from './MemoryMatchGame';
import { PictureRecallGame } from './PictureRecallGame';
import { WordRecallGame } from './WordRecallGame';
import { NumberRecallGame } from './NumberRecallGame';
import { PatternRecognitionGame } from './PatternRecognitionGame';
import { SimpleCalculationGame } from './SimpleCalculationGame';
import { ObjectMatchingGame } from './ObjectMatchingGame';
import { SequenceMemoryGame } from './SequenceMemoryGame';
import { AttentionChallengeGame } from './AttentionChallengeGame';
import { CategorySortingGame } from './CategorySortingGame';
import { FamilyPhotoRecallGame } from './FamilyPhotoRecallGame';
import { DailyRoutineSequencingGame } from './DailyRoutineSequencingGame';

// 10 New Games (13 to 22)
import { MemoryPairsGame } from './MemoryPairsGame';
import { WhatChangedGame } from './WhatChangedGame';
import { RememberOrderGame } from './RememberOrderGame';
import { FindDifferentGame } from './FindDifferentGame';
import { DailyObjectMemoryGame } from './DailyObjectMemoryGame';
import { SimpleRoutineOrderGame } from './SimpleRoutineOrderGame';
import { FaceNameMemoryGame } from './FaceNameMemoryGame';
import { SoundMemoryGame } from './SoundMemoryGame';
import { NumberMemoryGame } from './NumberMemoryGame';
import { ColorShapeMemoryGame } from './ColorShapeMemoryGame';

import { X, Volume2, Play } from 'lucide-react';

interface GameContainerProps {
  gameType: GameType;
  difficulty?: DifficultyLevel;
  onClose: () => void;
}

interface MetaInfo {
  icon: string;
  domain: CognitiveDomain;
  domainName: string;
  shortDesc: string;
  audioPrompt: string;
}

const META: Record<GameType, MetaInfo> = {
  // 12 Original Games
  'memory-match': {
    icon: '🌸',
    domain: 'memory',
    domainName: 'Visual & Spatial Memory',
    shortDesc: 'Find matching botanical and fruit cards. Take all the time you need.',
    audioPrompt: 'Welcome to Memory Match. Tap cards to turn them over and find matching pairs. Take your time.'
  },
  'picture-recall': {
    icon: '🏡',
    domain: 'memory',
    domainName: 'Visual Scene Recall',
    shortDesc: 'Observe the cozy courtyard scene for a few seconds, then recall the items present.',
    audioPrompt: 'Welcome to Picture Recall. Observe the scene, then tap the items that were in the picture.'
  },
  'word-recall': {
    icon: '📖',
    domain: 'language',
    domainName: 'Semantic Focus',
    shortDesc: 'Read the gentle question and choose the word that best belongs.',
    audioPrompt: 'Welcome to Word Recall. Read the prompt and tap the word that best matches.'
  },
  'number-recall': {
    icon: '🔢',
    domain: 'attention',
    domainName: 'Working Memory Digits',
    shortDesc: 'Watch the numbers appear one by one, then tap them in the same order.',
    audioPrompt: 'Welcome to Number Recall. Remember the numbers shown on screen, then tap them in order.'
  },
  'pattern-recognition': {
    icon: '🔷',
    domain: 'pattern',
    domainName: 'Executive Function',
    shortDesc: 'Observe the sequence of shapes and pick the item that logically completes the pattern.',
    audioPrompt: 'Welcome to Pattern Recognition. Find the shape that completes the pattern rhythm.'
  },
  'simple-calculation': {
    icon: '🌻',
    domain: 'speed',
    domainName: 'Processing Speed',
    shortDesc: 'Count the golden sunflowers and fresh fruits in your peaceful garden.',
    audioPrompt: 'Welcome to Number Garden. Count the items and tap your answer.'
  },
  'object-matching': {
    icon: '🔍',
    domain: 'language',
    domainName: 'Functional Association',
    shortDesc: 'Find the everyday item that naturally pairs with the prompt.',
    audioPrompt: 'Welcome to Object Matching. Tap the item that works together with the picture.'
  },
  'sequence-memory': {
    icon: '🎵',
    domain: 'pattern',
    domainName: 'Harmonic Sequence Recall',
    shortDesc: 'Watch the soothing light patterns and tap the colors back in the same order.',
    audioPrompt: 'Welcome to Sequence Recall. Watch the glowing colored pads and repeat the sequence.'
  },
  'attention-challenge': {
    icon: '🎯',
    domain: 'attention',
    domainName: 'Sustained Attention',
    shortDesc: 'Scan the grid carefully to spot the one unique item.',
    audioPrompt: 'Welcome to Attention Challenge. Find the one item that looks different from the others.'
  },
  'category-sorting': {
    icon: '🧺',
    domain: 'executive',
    domainName: 'Cognitive Flexibility',
    shortDesc: 'Sort fruits, garden flowers, and kitchen items into their proper baskets.',
    audioPrompt: 'Welcome to Category Sorting. Tap the basket where each item belongs.'
  },
  'family-photo-recall': {
    icon: '👨‍👩‍👧‍👦',
    domain: 'memory',
    domainName: 'Family Reminiscence',
    shortDesc: 'Look at cherished family photos and connect with your loved ones.',
    audioPrompt: 'Welcome to Family Photo Reminiscence. Look at the photograph and choose your loved ones.'
  },
  'routine-sequencing': {
    icon: '⏰',
    domain: 'executive',
    domainName: 'Routine Planning',
    shortDesc: 'Arrange the steps of brewing morning tea or daily routines in proper order.',
    audioPrompt: 'Welcome to Routine Sequencing. Tap each step in the order they happen from start to finish.'
  },

  // 10 New Games (13 to 22)
  'memory-pairs': {
    icon: '🧠',
    domain: 'memory',
    domainName: 'Visual Memory Pairs',
    shortDesc: 'Remember the revealed symbols and find matching pairs in the grid.',
    audioPrompt: 'Welcome to Memory Pairs. Memorize the cards and tap the matching pairs.'
  },
  'what-changed': {
    icon: '🔍',
    domain: 'attention',
    domainName: 'Scene Attention',
    shortDesc: 'Observe the scene closely and identify which object changed or disappeared.',
    audioPrompt: 'Welcome to What Changed. Observe the scene and spot which object changed.'
  },
  'remember-order': {
    icon: '➡️',
    domain: 'memory',
    domainName: 'Sequential Recall',
    shortDesc: 'Memorize the sequence of items, then reproduce their exact order.',
    audioPrompt: 'Welcome to Remember the Order. Remember the items in sequence and tap them in order.'
  },
  'find-different': {
    icon: '🎯',
    domain: 'attention',
    domainName: 'Visual Discrimination',
    shortDesc: 'Scan the grid and tap the one item that is different from the others.',
    audioPrompt: 'Welcome to Find the Different One. Tap the object that looks unique.'
  },
  'daily-object-memory': {
    icon: '☕',
    domain: 'memory',
    domainName: 'Everyday Object Memory',
    shortDesc: 'Recall familiar everyday items like tea cups, keys, and clocks.',
    audioPrompt: 'Welcome to Daily Object Memory. Remember the everyday objects shown on the table.'
  },
  'simple-routine-order': {
    icon: '🌅',
    domain: 'executive',
    domainName: 'Daily Routine Order',
    shortDesc: 'Arrange familiar daily activities from morning to evening in order.',
    audioPrompt: 'Welcome to Simple Routine Order. Arrange the daily activities from start to finish.'
  },
  'face-name-memory': {
    icon: '🤝',
    domain: 'memory',
    domainName: 'Social Reminiscence',
    shortDesc: 'Meet friendly companions and remember their faces and names.',
    audioPrompt: 'Welcome to Face and Name Memory. Remember your friendly companions and their names.'
  },
  'sound-memory': {
    icon: '🔔',
    domain: 'attention',
    domainName: 'Auditory Memory',
    shortDesc: 'Listen to a gentle sound and recognize which sound you heard.',
    audioPrompt: 'Welcome to Sound Memory. Listen carefully to the gentle sound and identify it.'
  },
  'number-memory': {
    icon: '🔢',
    domain: 'speed',
    domainName: 'Working Memory Digits',
    shortDesc: 'Memorize short number sequences and select the correct match.',
    audioPrompt: 'Welcome to Number Memory. Remember the short number sequence shown on screen.'
  },
  'color-shape-memory': {
    icon: '🔴',
    domain: 'pattern',
    domainName: 'Feature Binding',
    shortDesc: 'Remember the vibrant colors and shapes, then match the right combination.',
    audioPrompt: 'Welcome to Color and Shape Memory. Remember which color belongs to each shape.'
  }
};

export const GameContainer: React.FC<GameContainerProps> = ({
  gameType,
  difficulty = 'easy',
  onClose
}) => {
  const { speak, stopSpeaking, playSound } = useAccessibility();
  const { recordGameSession } = useAppData();

  const [gameState, setGameState] = useState<'instructions' | 'playing' | 'result'>('instructions');
  const [resultStats, setResultStats] = useState<{
    score: number;
    maxScore: number;
    accuracy: number;
    durationSeconds: number;
    mistakes: number;
    feedbackMessage: string;
  } | null>(null);

  const meta = META[gameType] || META['memory-pairs'];

  useEffect(() => {
    if (gameState === 'instructions') {
      speak(meta.audioPrompt);
    }
    return () => {
      stopSpeaking();
    };
  }, [gameState, gameType]);

  const handleStart = () => {
    stopSpeaking();
    playSound('tap');
    setGameState('playing');
  };

  const handleComplete = (stats: {
    score: number;
    maxScore: number;
    accuracy: number;
    durationSeconds: number;
    mistakes: number;
    feedbackMessage: string;
  }) => {
    setResultStats(stats);
    setGameState('result');

    recordGameSession({
      gameType,
      gameTitle: getGameDisplayName(gameType),
      domain: meta.domain,
      score: stats.score,
      maxScore: stats.maxScore,
      accuracy: stats.accuracy,
      durationSeconds: stats.durationSeconds,
      mistakes: stats.mistakes,
      difficulty,
      feedbackMessage: stats.feedbackMessage
    });

    speak(`Great job! You finished with a ${stats.score} percent score.`);
  };

  const handlePlayAgain = () => {
    stopSpeaking();
    setResultStats(null);
    setGameState('playing');
  };

  const handleDone = () => {
    stopSpeaking();
    playSound('tap');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleDone} role="dialog" aria-modal="true">
      <div className="modal-container" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: '1.4rem' }}>{meta.icon}</span>
            <div>
              <h2 style={{ fontSize: 'calc(1.2rem * var(--font-scale))' }}>{getGameDisplayName(gameType)}</h2>
              <span className="badge badge-primary" style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>
                {meta.domainName} • {difficulty}
              </span>
            </div>
          </div>

          <button className="btn btn-outline btn-icon" onClick={handleDone} aria-label="Close activity">
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {gameState === 'instructions' && (
            <div className="game-instruction-card">
              <div className="game-instruction-icon">{meta.icon}</div>
              <h3 style={{ fontSize: 'calc(1.4rem * var(--font-scale))', color: 'var(--text-primary)' }}>
                {getGameDisplayName(gameType)}
              </h3>
              <p
                style={{
                  fontSize: 'calc(1.1rem * var(--font-scale))',
                  color: 'var(--text-secondary)',
                  maxWidth: '460px',
                  lineHeight: 1.6
                }}
              >
                {meta.shortDesc}
              </p>

              <div
                style={{
                  backgroundColor: 'var(--primary-surface)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-3) var(--space-4)',
                  color: 'var(--primary-hover)',
                  fontWeight: 600
                }}
              >
                🌸 Take all the time you need. No stressful countdowns or penalties!
              </div>

              <button
                className="btn btn-outline"
                onClick={() => speak(meta.audioPrompt)}
                style={{ minHeight: '52px' }}
              >
                <Volume2 size={22} color="var(--primary)" />
                <span>Hear Instructions Aloud</span>
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <>
              {/* 12 Original Games */}
              {gameType === 'memory-match' && <MemoryMatchGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'picture-recall' && <PictureRecallGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'word-recall' && <WordRecallGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'number-recall' && <NumberRecallGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'pattern-recognition' && <PatternRecognitionGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'simple-calculation' && <SimpleCalculationGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'object-matching' && <ObjectMatchingGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'sequence-memory' && <SequenceMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'attention-challenge' && <AttentionChallengeGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'category-sorting' && <CategorySortingGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'family-photo-recall' && <FamilyPhotoRecallGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'routine-sequencing' && <DailyRoutineSequencingGame difficulty={difficulty} onComplete={handleComplete} />}

              {/* 10 New Games (13 to 22) */}
              {gameType === 'memory-pairs' && <MemoryPairsGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'what-changed' && <WhatChangedGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'remember-order' && <RememberOrderGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'find-different' && <FindDifferentGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'daily-object-memory' && <DailyObjectMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'simple-routine-order' && <SimpleRoutineOrderGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'face-name-memory' && <FaceNameMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'sound-memory' && <SoundMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'number-memory' && <NumberMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
              {gameType === 'color-shape-memory' && <ColorShapeMemoryGame difficulty={difficulty} onComplete={handleComplete} />}
            </>
          )}

          {gameState === 'result' && resultStats && (
            <GameResultModal
              gameType={gameType}
              score={resultStats.score}
              accuracy={resultStats.accuracy}
              durationSeconds={resultStats.durationSeconds}
              mistakes={resultStats.mistakes}
              difficulty={difficulty}
              feedbackMessage={resultStats.feedbackMessage}
              onPlayAgain={handlePlayAgain}
              onDone={handleDone}
            />
          )}
        </div>

        {/* Footer */}
        {gameState === 'instructions' && (
          <div className="modal-footer">
            <button className="btn btn-primary btn-hero" onClick={handleStart} style={{ width: '100%' }}>
              <Play size={22} />
              <span>START ACTIVITY</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
