import React, { useState, useEffect } from 'react';
import { DifficultyLevel } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Volume2, CheckCircle2, AlertCircle, Play } from 'lucide-react';

interface SoundMemoryGameProps {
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

interface SoundItem {
  id: string;
  title: string;
  icon: string;
  frequency: number;
  type: OscillatorType;
  durationMs: number;
}

const SOUNDS: SoundItem[] = [
  { id: 'bell', title: 'Temple Bell', icon: '🔔', frequency: 587.33, type: 'sine', durationMs: 1200 },
  { id: 'bird', title: 'Morning Bird', icon: '🐦', frequency: 880.0, type: 'triangle', durationMs: 800 },
  { id: 'clock', title: 'Grandfather Clock', icon: '⏰', frequency: 329.63, type: 'square', durationMs: 600 },
  { id: 'doorbell', title: 'Chime Doorbell', icon: '🚪', frequency: 659.25, type: 'sine', durationMs: 1000 },
  { id: 'water', title: 'Flowing Stream', icon: '💧', frequency: 440.0, type: 'sine', durationMs: 900 }
];

export const SoundMemoryGame: React.FC<SoundMemoryGameProps> = ({ difficulty, onComplete }) => {
  const { playSound, speak } = useAccessibility();

  const [currentRound, setCurrentRound] = useState(0);
  const [phase, setPhase] = useState<'listen' | 'recall'>('listen');
  const [targetSound, setTargetSound] = useState<SoundItem>(SOUNDS[0]);
  const [choices, setChoices] = useState<SoundItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [startTime] = useState(Date.now());

  const playSynthesizedSound = (sound: SoundItem) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = sound.type;
      osc.frequency.setValueAtTime(sound.frequency, ctx.currentTime);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + sound.durationMs / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + sound.durationMs / 1000);
    } catch {
      // Audio synthesis fallback
    }
  };

  useEffect(() => {
    const randomTarget = SOUNDS[Math.floor(Math.random() * SOUNDS.length)];
    setTargetSound(randomTarget);

    const shuffled = [...SOUNDS].sort(() => Math.random() - 0.5);
    const pool = [randomTarget, ...shuffled.filter((s) => s.id !== randomTarget.id).slice(0, 2)].sort(
      () => Math.random() - 0.5
    );
    setChoices(pool);
    setSelectedId(null);
    setPhase('listen');

    speak('Listen to the gentle sound.');
    playSynthesizedSound(randomTarget);

    const timer = setTimeout(() => {
      setPhase('recall');
      speak('Which sound did you just hear?');
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentRound]);

  const handleSelectSound = (sound: SoundItem) => {
    if (selectedId !== null) return;
    setSelectedId(sound.id);
    playSynthesizedSound(sound);

    const isCorrect = sound.id === targetSound.id;
    if (isCorrect) {
      playSound('success');
      setScore((s) => s + 34);
      speak(`Correct! It was the ${targetSound.title}.`);
    } else {
      playSound('tap');
      setMistakes((m) => m + 1);
      speak(`That was the ${sound.title}. The earlier sound was the ${targetSound.title}.`);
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
              ? 'Excellent auditory attention! You identified every sound accurately.'
              : 'Nice auditory practice! Sound discrimination stimulates temporal auditory pathways.'
        });
      }
    }, 2200);
  };

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
        Round {currentRound + 1} of 3
      </div>

      {phase === 'listen' && (
        <div style={{ padding: 'var(--space-6) 0' }}>
          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(99, 102, 241, 0.25)',
              border: '2px solid var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto var(--space-4) auto',
              animation: 'pulseSlow 2s infinite ease-in-out'
            }}
          >
            <Volume2 size={48} color="var(--primary)" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>
            Listening to sound...
          </h3>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => playSynthesizedSound(targetSound)}
            style={{ marginTop: '8px', fontSize: '0.9rem' }}
          >
            <Play size={16} />
            <span>Replay Sound</span>
          </button>
        </div>
      )}

      {phase === 'recall' && (
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-5)' }}>
            Which sound did you hear?
          </h3>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxWidth: '420px',
              margin: '0 auto'
            }}
          >
            {choices.map((sound) => {
              const isSelected = selectedId === sound.id;
              const isCorrect = sound.id === targetSound.id;

              let bg = 'rgba(30, 41, 59, 0.85)';
              let border = '1px solid rgba(255, 255, 255, 0.15)';

              if (selectedId !== null) {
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
                  key={sound.id}
                  type="button"
                  onClick={() => handleSelectSound(sound)}
                  disabled={selectedId !== null}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 20px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: bg,
                    border,
                    color: '#ffffff',
                    cursor: selectedId === null ? 'pointer' : 'default',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{ fontSize: '2rem' }}>{sound.icon}</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>{sound.title}</span>
                  </div>
                  {selectedId !== null && isCorrect && <CheckCircle2 size={22} color="#34d399" />}
                  {selectedId !== null && isSelected && !isCorrect && <AlertCircle size={22} color="#f87171" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
