import React, { useState } from 'react';
import { useTranslation } from '../../context/I18nContext';
import { Globe, Check, ChevronDown, X } from 'lucide-react';

interface LanguageSelectorProps {
  variant?: 'compact' | 'full' | 'inline';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'compact' }) => {
  const { language, setLanguage, supportedLanguages, currentLanguageMeta, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = supportedLanguages.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        className="btn btn-outline"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          minHeight: '40px',
          padding: '6px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 'var(--radius-lg)'
        }}
        aria-label="Select Language"
      >
        <span style={{ fontSize: '1.2rem' }}>{currentLanguageMeta.flag}</span>
        <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{currentLanguageMeta.nativeName}</span>
        <ChevronDown size={14} opacity={0.7} />
      </button>

      {isOpen && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999
            }}
            onClick={() => setIsOpen(false)}
          />
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              right: 0,
              width: '260px',
              maxHeight: '340px',
              backgroundColor: 'rgba(15, 23, 42, 0.98)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(16px)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Search Input */}
            <div style={{ padding: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search language..."
                style={{
                  width: '100%',
                  padding: '6px 10px',
                  fontSize: '0.85rem',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: 'var(--radius-md)',
                  color: '#ffffff'
                }}
                autoFocus
              />
            </div>

            {/* Language List */}
            <div style={{ overflowY: 'auto', flex: 1, padding: '4px' }}>
              {filtered.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLanguage(l.code);
                    setIsOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: language === l.code ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    color: language === l.code ? '#ffffff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>{l.flag}</span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#ffffff' }}>{l.nativeName}</div>
                      <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{l.name}</div>
                    </div>
                  </div>
                  {language === l.code && <Check size={16} color="var(--primary)" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
