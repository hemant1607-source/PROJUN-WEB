import React from 'react';
import { PatientRank } from '../../types';
import { rankingService, ALL_18_RANKS } from '../../services/rankingService';

interface RankBadgeProps {
  rank: PatientRank;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTitle?: boolean;
  showLevel?: boolean;
  animate?: boolean;
  className?: string;
  onClick?: () => void;
}

export const RankBadge: React.FC<RankBadgeProps> = ({
  rank,
  size = 'md',
  showTitle = false,
  showLevel = true,
  animate = true,
  className = '',
  onClick
}) => {
  const rankDef = rankingService.getRankDef(rank);

  const dimensionMap = {
    sm: { box: 36, iconSize: 20, font: '0.75rem' },
    md: { box: 56, iconSize: 30, font: '0.9rem' },
    lg: { box: 84, iconSize: 46, font: '1.1rem' },
    xl: { box: 120, iconSize: 66, font: '1.35rem' }
  };

  const { box, font } = dimensionMap[size];

  // Visual motifs per tier and level
  const renderTierInsignia = () => {
    const tier = rankDef.tier;
    const level = rankDef.level;

    switch (tier) {
      case 'BEGINNER':
        return (
          <g>
            {/* Sprout & Leaf Motif */}
            <circle cx="50" cy="50" r="38" fill="url(#bg-grad-beginner)" stroke={rankDef.accentColor} strokeWidth="3.5" />
            <path
              d="M50 68 C50 50 40 40 32 38 C42 36 50 44 50 68 Z"
              fill={rankDef.accentColor}
            />
            {level >= 2 && (
              <path
                d="M50 68 C50 50 60 40 68 38 C58 36 50 44 50 68 Z"
                fill={rankDef.accentColor}
              />
            )}
            {level === 3 && (
              <circle cx="50" cy="30" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            )}
          </g>
        );

      case 'ALPHA':
        return (
          <g>
            {/* Sapphire Hex Shield & Wings */}
            <polygon
              points="50,15 82,32 82,68 50,85 18,68 18,32"
              fill="url(#bg-grad-alpha)"
              stroke={rankDef.accentColor}
              strokeWidth="3.5"
            />
            <path d="M50 28 L58 44 L76 44 L62 55 L67 72 L50 62 L33 72 L38 55 L24 44 L42 44 Z" fill="#ffffff" opacity="0.9" />
            {level >= 2 && (
              <circle cx="28" cy="24" r="3.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
            )}
            {level === 3 && (
              <circle cx="72" cy="24" r="3.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1" />
            )}
          </g>
        );

      case 'BETA':
        return (
          <g>
            {/* Emerald Octagon Crest with Diamond Core */}
            <polygon
              points="35,14 65,14 86,35 86,65 65,86 35,86 14,65 14,35"
              fill="url(#bg-grad-beta)"
              stroke={rankDef.accentColor}
              strokeWidth="3.5"
            />
            <polygon points="50,28 68,50 50,72 32,50" fill="#a7f3d0" stroke="#059669" strokeWidth="2" />
            {level >= 2 && (
              <path d="M26 30 L36 20 M74 30 L64 20" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
            )}
            {level === 3 && (
              <path d="M26 70 L36 80 M74 70 L64 80" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
            )}
          </g>
        );

      case 'GAMMA':
        return (
          <g>
            {/* Celestial Amethyst Starburst */}
            <circle cx="50" cy="50" r="38" fill="url(#bg-grad-gamma)" stroke={rankDef.accentColor} strokeWidth="3.5" />
            {/* Orbiting Ring */}
            <ellipse cx="50" cy="50" rx="42" ry="18" fill="none" stroke="#ddd6fe" strokeWidth="2.5" transform="rotate(-25 50 50)" />
            <polygon points="50,22 56,40 74,40 60,52 65,70 50,58 35,70 40,52 26,40 44,40" fill="#ffffff" />
            {level >= 2 && (
              <circle cx="78" cy="38" r="4.5" fill="#c4b5fd" stroke="#ffffff" strokeWidth="1.5" />
            )}
            {level === 3 && (
              <circle cx="22" cy="62" r="4.5" fill="#c4b5fd" stroke="#ffffff" strokeWidth="1.5" />
            )}
          </g>
        );

      case 'MASTER':
        return (
          <g>
            {/* Radiant Golden Sun Crown with Rubies */}
            <polygon
              points="50,10 62,28 85,24 80,48 95,65 74,76 72,98 50,88 28,98 26,76 5,65 20,48 15,24 38,28"
              fill="url(#bg-grad-master)"
              stroke="#fbbf24"
              strokeWidth="3.5"
            />
            <circle cx="50" cy="52" r="22" fill="#78350f" stroke="#fde68a" strokeWidth="2.5" />
            {/* Crown Motif */}
            <path d="M38 58 L42 42 L50 50 L58 42 L62 58 Z" fill="#fbbf24" stroke="#ffffff" strokeWidth="1" />
            <circle cx="50" cy="40" r="3.5" fill="#f43f5e" />
            {level >= 2 && (
              <circle cx="42" cy="44" r="2.5" fill="#f43f5e" />
            )}
            {level === 3 && (
              <circle cx="58" cy="44" r="2.5" fill="#f43f5e" />
            )}
          </g>
        );

      case 'PERFECTION':
        return (
          <g>
            {/* Supreme Ruby & Lotus Perfection Aura */}
            <defs>
              <filter id="divine-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Outer Sacred Geometry Radiance */}
            <circle cx="50" cy="50" r="44" fill="none" stroke="#fda4af" strokeWidth="2" strokeDasharray="4 3" />
            <polygon
              points="50,8 60,25 80,18 78,38 96,50 78,62 80,82 60,75 50,92 40,75 20,82 22,62 4,50 22,38 20,18 40,25"
              fill="url(#bg-grad-perfection)"
              stroke="#f43f5e"
              strokeWidth="3.5"
              filter="url(#divine-glow)"
            />
            <circle cx="50" cy="50" r="24" fill="#881337" stroke="#fda4af" strokeWidth="2.5" />
            {/* Lotus Gem Petals */}
            <path d="M50 34 C55 42 62 48 50 64 C38 48 45 42 50 34 Z" fill="#fda4af" />
            <circle cx="50" cy="50" r="6" fill="#ffffff" />
            {level >= 2 && (
              <circle cx="34" cy="50" r="3.5" fill="#fef08a" stroke="#f43f5e" strokeWidth="1" />
            )}
            {level === 3 && (
              <circle cx="66" cy="50" r="3.5" fill="#fef08a" stroke="#f43f5e" strokeWidth="1" />
            )}
          </g>
        );

      default:
        return <circle cx="50" cy="50" r="36" fill="#64748b" />;
    }
  };

  return (
    <div
      className={`rank-badge-wrapper ${className}`}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative'
      }}
      title={`${rankDef.title}: ${rankDef.description}`}
    >
      <div
        className="rank-badge-icon"
        style={{
          width: `${box}px`,
          height: `${box}px`,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: `drop-shadow(0 4px 12px ${rankDef.glowColor})`,
          transition: 'transform 0.2s ease, filter 0.2s ease'
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          style={{
            overflow: 'visible',
            animation: animate ? 'pulseSlow 4s infinite ease-in-out' : 'none'
          }}
        >
          <defs>
            <linearGradient id="bg-grad-beginner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id="bg-grad-alpha" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="bg-grad-beta" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="bg-grad-gamma" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>
            <linearGradient id="bg-grad-master" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id="bg-grad-perfection" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>

          {renderTierInsignia()}
        </svg>

        {/* Level Pips */}
        {showLevel && (
          <div
            style={{
              position: 'absolute',
              bottom: size === 'sm' ? '-4px' : size === 'md' ? '-6px' : '-8px',
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: `1.5px solid ${rankDef.accentColor}`,
              borderRadius: '9999px',
              padding: size === 'sm' ? '1px 5px' : '2px 8px',
              fontSize: size === 'sm' ? '0.65rem' : '0.75rem',
              fontWeight: 800,
              color: '#ffffff',
              boxShadow: `0 2px 8px ${rankDef.glowColor}`,
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap'
            }}
          >
            Lvl {rankDef.level}
          </div>
        )}
      </div>

      {showTitle && (
        <span
          style={{
            marginTop: '8px',
            fontSize: font,
            fontWeight: 800,
            color: 'var(--text-primary)',
            textAlign: 'center',
            letterSpacing: '0.02em'
          }}
        >
          {rankDef.title}
        </span>
      )}
    </div>
  );
};
