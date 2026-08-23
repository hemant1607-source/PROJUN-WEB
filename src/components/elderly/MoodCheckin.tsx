import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

const MOODS = [
  { id: 'energetic', emoji: '☀️', label: 'Energetic', desc: 'Feeling bright & lively' },
  { id: 'happy', emoji: '😊', label: 'Happy', desc: 'Content & joyful' },
  { id: 'calm', emoji: '🌿', label: 'Peaceful', desc: 'Relaxed & centered' },
  { id: 'restful', emoji: '☕', label: 'Taking it Easy', desc: 'Resting comfortably' }
];

export const MoodCheckin: React.FC = () => {
  const { playSound, speak } = useAccessibility();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleSelectMood = (mood: typeof MOODS[0]) => {
    playSound('tap');
    setSelectedMood(mood.id);
    speak(`You selected ${mood.label}. Wishing you a peaceful and wonderful day.`);
  };

  return (
    <div className="card card-highlight">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.4rem' }}>🌤️</span>
          <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))' }}>How are you feeling today?</h3>
        </div>
        {selectedMood && (
          <span className="badge badge-success">✓ Checked In</span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)' }}>
        {MOODS.map((mood) => {
          const isSelected = selectedMood === mood.id;
          return (
            <button
              key={mood.id}
              onClick={() => handleSelectMood(mood)}
              className="btn btn-outline"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 'var(--space-3) var(--space-1)',
                minHeight: 'calc(80px * var(--target-scale))',
                backgroundColor: isSelected ? 'var(--primary-surface)' : 'var(--surface)',
                borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                borderRadius: 'var(--radius-md)',
                transform: isSelected ? 'scale(1.03)' : 'none',
                boxShadow: isSelected ? 'var(--shadow-sm)' : 'none'
              }}
              aria-label={`${mood.label}: ${mood.desc}`}
            >
              <span style={{ fontSize: 'calc(2rem * var(--font-scale))', lineHeight: 1 }}>{mood.emoji}</span>
              <span style={{ fontSize: 'calc(0.85rem * var(--font-scale))', fontWeight: 700, marginTop: '4px' }}>
                {mood.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
