import React, { useState } from 'react';
import { Sparkles, Heart, Star, Smile } from 'lucide-react';
import logoImg from '../../assets/logo.png';

interface CuteMascotProps {
  size?: number;
  message?: string;
  subMessage?: string;
  showSparkles?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
}

export const CuteMascot: React.FC<CuteMascotProps> = ({
  size = 120,
  message = "Hello! I'm Bubbly Brain!",
  subMessage = "Let's keep our minds bright and happy today! ✨",
  showSparkles = true,
  interactive = true,
  onClick,
  className = ''
}) => {
  const [isWobbling, setIsWobbling] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMascotClick = (e: React.MouseEvent) => {
    setIsWobbling(true);
    setTimeout(() => setIsWobbling(false), 800);

    const newHeart = {
      id: Date.now(),
      x: (Math.random() - 0.5) * 40,
      y: (Math.random() - 0.5) * 40
    };
    setHearts((prev) => [...prev.slice(-4), newHeart]);

    if (onClick) onClick();
  };

  return (
    <div
      className={`cute-mascot-container ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        userSelect: 'none'
      }}
    >
      {/* Floating Sparkles & Hearts */}
      {showSparkles && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '-10px',
              right: '-12px',
              animation: 'cuteSparkleSpin 2.8s linear infinite',
              color: '#f59e0b',
              pointerEvents: 'none'
            }}
          >
            <Sparkles size={22} />
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '-14px',
              animation: 'cuteSparkleSpin 3.5s linear infinite reverse',
              color: '#ec4899',
              pointerEvents: 'none'
            }}
          >
            <Star size={18} fill="#ec4899" />
          </div>
        </>
      )}

      {/* Dynamic Click Floating Hearts */}
      {hearts.map((h) => (
        <div
          key={h.id}
          style={{
            position: 'absolute',
            top: '20%',
            left: `calc(50% + ${h.x}px)`,
            animation: 'heartFloatUp 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards',
            color: '#f43f5e',
            pointerEvents: 'none',
            zIndex: 10
          }}
        >
          <Heart size={24} fill="#f43f5e" />
        </div>
      ))}

      {/* Mascot Image with Float Animation */}
      <div
        onClick={interactive ? handleMascotClick : undefined}
        style={{
          cursor: interactive ? 'pointer' : 'default',
          position: 'relative',
          padding: '8px'
        }}
      >
        <img
          src={logoImg}
          alt="PROJUN Brain Mascot"
          className="cute-mascot-img"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '24px',
            objectFit: 'contain',
            transform: isWobbling ? 'scale(1.15) rotate(8deg)' : undefined,
            transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            filter: 'drop-shadow(0 14px 30px rgba(99, 102, 241, 0.55))'
          }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = './logo.png';
          }}
        />
      </div>

      {/* Cheerful Speech Bubble */}
      {message && (
        <div
          style={{
            marginTop: '12px',
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            borderRadius: 'var(--radius-xl)',
            padding: '12px 20px',
            textAlign: 'center',
            maxWidth: '360px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.4), 0 0 15px rgba(99, 102, 241, 0.25)',
            position: 'relative'
          }}
        >
          {/* Bubble Arrow */}
          <div
            style={{
              position: 'absolute',
              top: '-8px',
              left: '50%',
              transform: 'translateX(-50%) rotate(45deg)',
              width: '14px',
              height: '14px',
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              borderTop: '1px solid rgba(99, 102, 241, 0.4)',
              borderLeft: '1px solid rgba(99, 102, 241, 0.4)'
            }}
          />
          <h4
            style={{
              fontSize: '1rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #a5b4fc 0%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <Smile size={16} color="#38bdf8" />
            {message}
          </h4>
          {subMessage && (
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
              {subMessage}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
