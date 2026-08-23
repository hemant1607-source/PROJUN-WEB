import React, { useEffect } from 'react';
import { PatientRank } from '../../types';
import { rankingService } from '../../services/rankingService';
import { RankBadge } from './RankBadge';
import { Sparkles, Check, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RankCelebrationModalProps {
  rank: PatientRank;
  onClose: () => void;
}

export const RankCelebrationModal: React.FC<RankCelebrationModalProps> = ({ rank, onClose }) => {
  const rankDef = rankingService.getRankDef(rank);

  useEffect(() => {
    // Gentle celebratory confetti bursts
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.65 },
        colors: [rankDef.accentColor, '#38bdf8', '#34d399', '#f59e0b', '#fda4af']
      });
    } catch {
      // Graceful fallback
    }
  }, [rankDef]);

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      style={{
        zIndex: 9999,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-4)'
      }}
    >
      <div
        className="modal-container"
        style={{
          maxWidth: '480px',
          textAlign: 'center',
          padding: 'var(--space-8)',
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          border: `2px solid ${rankDef.accentColor}`,
          borderRadius: 'var(--radius-xl)',
          boxShadow: `0 20px 50px rgba(0, 0, 0, 0.6), 0 0 35px ${rankDef.glowColor}`
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🎉</div>
        <h2 style={{ fontSize: 'calc(1.8rem * var(--font-scale))', fontWeight: 800, color: '#ffffff', margin: '0 0 6px 0' }}>
          Great Job!
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: '0 0 var(--space-6) 0' }}>
          Your daily brain exercises unlocked a new achievement!
        </p>

        {/* Big Rank Badge */}
        <div style={{ margin: 'var(--space-6) 0' }}>
          <RankBadge rank={rank} size="xl" showLevel={true} animate={true} />
        </div>

        <div
          style={{
            display: 'inline-block',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: `1px solid ${rankDef.accentColor}`,
            padding: '8px 24px',
            borderRadius: '9999px',
            fontSize: '1.2rem',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: 'var(--space-4)'
          }}
        >
          {rankDef.title}
        </div>

        <p
          style={{
            fontSize: '1.05rem',
            color: '#e2e8f0',
            lineHeight: 1.6,
            maxWidth: '380px',
            margin: '0 auto var(--space-6) auto'
          }}
        >
          {rankDef.elderlyEncouragement}
        </p>

        <button
          className="btn btn-primary btn-hero"
          onClick={onClose}
          style={{
            width: '100%',
            backgroundColor: rankDef.badgeColor,
            boxShadow: `0 8px 24px ${rankDef.glowColor}`
          }}
        >
          <Sparkles size={20} />
          <span>CONTINUE PLAYING</span>
        </button>
      </div>
    </div>
  );
};
