import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useAppData } from '../../context/AppDataContext';
import { DifficultyLevel } from '../../types';

interface FamilyPhotoRecallGameProps {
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

export const FamilyPhotoRecallGame: React.FC<FamilyPhotoRecallGameProps> = ({ onComplete }) => {
  const { playSound } = useAccessibility();
  const { memoryPhotos } = useAppData();
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Look at the cherished photograph and recognize your loved ones.');
  const [startTime] = useState<number>(Date.now());
  const [isProcessing, setIsProcessing] = useState(false);

  const photos = memoryPhotos.length ? memoryPhotos : [
    {
      id: 'fallback-1',
      title: 'Grandchildren in the Garden',
      photoUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      relationship: 'Grandchildren (Aarav & Ananya)',
      year: '2024',
      peopleInPhoto: ['Aarav', 'Ananya'],
      location: 'Home Garden'
    }
  ];

  const currentPhoto = photos[index % photos.length];

  // Distractors
  const relationshipChoices = [
    currentPhoto.relationship,
    'High School Classmates',
    'Old Office Colleagues',
    'Neighborhood Neighbors'
  ].sort(() => Math.random() - 0.5);

  const handleSelect = (choice: string) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setSelectedOption(choice);

    if (choice === currentPhoto.relationship) {
      playSound('success');
      setFeedback(`❤️ Beautiful! Yes, these are your beloved ${currentPhoto.relationship}.`);

      setTimeout(() => {
        if (index < Math.min(3, photos.length) - 1) {
          setIndex((i) => i + 1);
          setSelectedOption(null);
          setFeedback('Look at the cherished photograph and recognize your loved ones.');
          setIsProcessing(false);
        } else {
          const duration = Math.max(10, Math.round((Date.now() - startTime) / 1000));
          onComplete({
            score: 98,
            maxScore: 100,
            accuracy: 98,
            durationSeconds: duration,
            mistakes,
            feedbackMessage: 'Heartwarming reminiscence! Connecting with loved ones strengthens our emotional memory.'
          });
        }
      }, 1000);
    } else {
      playSound('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback('Take a gentle look at the familiar faces in the photo once more.');
      setTimeout(() => {
        setSelectedOption(null);
        setIsProcessing(false);
      }, 900);
    }
  };

  const progressPercent = Math.round(((index + 1) / Math.min(3, photos.length)) * 100);

  return (
    <div className="game-viewport">
      <div className="game-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.2rem' }}>👨‍👩‍👧‍👦</span>
          <span style={{ fontWeight: 700 }}>Memory: {index + 1} of {Math.min(3, photos.length)}</span>
        </div>
        <div className="badge badge-primary">Family Reminiscence</div>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Memory Photo Card */}
      <div
        className="card"
        style={{
          padding: 0,
          overflow: 'hidden',
          borderRadius: 'var(--radius-xl)',
          border: '3px solid var(--primary-light)',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <img
          src={currentPhoto.photoUrl}
          alt={currentPhoto.title}
          style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
        />
        <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--surface)' }}>
          <h4 style={{ fontSize: 'calc(1.1rem * var(--font-scale))', fontWeight: 800 }}>{currentPhoto.title}</h4>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Captured: {currentPhoto.year || 'Family Archives'} • {currentPhoto.location || 'Home'}
          </p>
        </div>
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

      {/* Question Prompt & Choices */}
      <div className="choice-grid">
        {relationshipChoices.map((choice, idx) => {
          let btnClass = 'choice-button';
          if (selectedOption === choice) {
            btnClass += choice === currentPhoto.relationship ? ' correct' : ' wrong-gentle';
          }
          return (
            <button
              key={idx}
              className={btnClass}
              onClick={() => handleSelect(choice)}
              disabled={isProcessing}
            >
              <span style={{ fontSize: 'calc(2rem * var(--font-scale))', flexShrink: 0 }}>❤️</span>
              <span>{choice}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
