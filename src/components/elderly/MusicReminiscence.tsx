import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Play, Pause, Music, Volume2, Sparkles, Heart } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

interface MelodyTrack {
  id: string;
  title: string;
  category: string;
  era: string;
  icon: string;
  desc: string;
}

const TRACKS: MelodyTrack[] = [
  {
    id: 'track-1',
    title: 'Morning Flute & Golden Sunrise',
    category: 'Classical Raag',
    era: 'Peaceful Morning',
    icon: '🪈',
    desc: 'Gentle, soothing flute notes designed for calm morning meditation and grounding.'
  },
  {
    id: 'track-2',
    title: 'Nostalgic Acoustic Sitar Strum',
    category: 'Heritage Melody',
    era: 'Golden 1970s',
    icon: '🎵',
    desc: 'Warm sitar and acoustic vibrations recalling pleasant nostalgic evenings with family.'
  },
  {
    id: 'track-3',
    title: 'Monsoon Raindrops on Garden Leaves',
    category: 'Nature Harmony',
    era: 'Monsoon Reminiscence',
    icon: '🌧️',
    desc: 'Relaxing ambient sounds of gentle raindrops falling on fresh leaves and clay tiles.'
  },
  {
    id: 'track-4',
    title: 'Vintage Radio & Brass Chimes',
    category: 'Old Era Classics',
    era: '1960s Radio',
    icon: '📻',
    desc: 'Warm harmonic vintage chords bringing back cheerful memories and gatherings.'
  }
];

export const MusicReminiscence: React.FC = () => {
  const { playSound, speak } = useAccessibility();
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleTogglePlay = (track: MelodyTrack) => {
    if (playingId === track.id) {
      setPlayingId(null);
    } else {
      setPlayingId(track.id);
      playSound('success');
      speak(`Now playing ${track.title}. Relax and enjoy the gentle music.`);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '980px', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div>
          <h1 style={{ fontSize: 'calc(2rem * var(--font-scale))', fontWeight: 800 }}>Music & Melodic Reminiscence</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1rem * var(--font-scale))' }}>
            Calming melodies and nostalgic soundscapes to relax the mind and evoke happy memories.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div
          className="card card-hero cute-game-card"
          style={{
            padding: 'var(--space-8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            border: '1px solid rgba(99, 102, 241, 0.35)'
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>
              <Music size={14} /> Ambient Sound Therapy
            </span>
            <h2 style={{ fontSize: 'calc(1.5rem * var(--font-scale))', color: '#ffffff', fontWeight: 800 }}>
              Melodies Nurture Cognitive Peace
            </h2>
            <p style={{ fontSize: 'calc(0.95rem * var(--font-scale))', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.6 }}>
              Familiar traditional raags stimulate auditory cortex pathways, reduce stress hormones, and induce a peaceful heart rhythm.
            </p>
          </div>
          <span className="cute-game-badge" style={{ fontSize: 'calc(3.5rem * var(--font-scale))' }}>🎶</span>
        </div>
      </ScrollReveal>

      {/* Playlist Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {TRACKS.map((track, idx) => {
          const isPlaying = playingId === track.id;
          return (
            <ScrollReveal key={track.id} delay={150 + idx * 80}>
              <div
                className={`card cute-game-card ${isPlaying ? 'card-highlight' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 'var(--space-5)',
                  flexDirection: 'row',
                  gap: 'var(--space-4)',
                  border: isPlaying ? '2px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: isPlaying ? '0 0 25px rgba(56, 189, 248, 0.3)' : undefined
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1 }}>
                  <div
                    className="cute-game-badge"
                    style={{
                      fontSize: '2.4rem',
                      backgroundColor: 'rgba(99, 102, 241, 0.12)',
                      padding: 'var(--space-3)',
                      borderRadius: 'var(--radius-xl)',
                      lineHeight: 1
                    }}
                  >
                    {track.icon}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))', fontWeight: 800, color: '#ffffff' }}>{track.title}</h3>
                      <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{track.category}</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>{track.desc}</p>
                    <span className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '2px', display: 'block' }}>{track.era}</span>
                  </div>
                </div>

                <button
                  className={`btn ${isPlaying ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handleTogglePlay(track)}
                  style={{ minWidth: '120px', padding: '10px 18px', flexShrink: 0 }}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                  <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
                </button>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
