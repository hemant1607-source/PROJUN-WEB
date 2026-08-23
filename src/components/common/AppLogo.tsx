import React, { useState } from 'react';
import logoImg from '../../assets/logo.png';

export { logoImg };

interface AppLogoProps {
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
  borderRadius?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  size = 40,
  className = '',
  style = {},
  alt = 'PROJUN Logo',
  borderRadius = '12px'
}) => {
  const [loadFailed, setLoadFailed] = useState(false);
  const dimension = typeof size === 'number' ? `${size}px` : size;

  if (loadFailed) {
    // Graceful fallback SVG icon if image cannot be loaded
    return (
      <div
        className={`app-logo-fallback ${className}`}
        style={{
          width: dimension,
          height: dimension,
          borderRadius,
          background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontWeight: 800,
          fontSize: typeof size === 'number' ? `${Math.max(14, size * 0.4)}px` : '1rem',
          boxShadow: '0 4px 12px rgba(79, 70, 229, 0.35)',
          userSelect: 'none',
          ...style
        }}
        title={alt}
      >
        <span>PJ</span>
      </div>
    );
  }

  return (
    <img
      src={logoImg}
      alt={alt}
      className={className}
      style={{
        width: dimension,
        height: dimension,
        borderRadius,
        objectFit: 'contain',
        ...style
      }}
      onError={() => {
        setLoadFailed(true);
      }}
    />
  );
};

export default AppLogo;
