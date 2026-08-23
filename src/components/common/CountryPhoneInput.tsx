import React, { useState, useRef, useEffect } from 'react';
import {
  COUNTRIES_PHONE_DATA,
  CountryPhoneData,
  DEFAULT_COUNTRY,
  validatePhoneNumber,
  parseInternationalPhone
} from '../../data/countryPhoneCodes';
import { ChevronDown, Search, Check, AlertCircle, Phone } from 'lucide-react';

interface CountryPhoneInputProps {
  value: string; // The national number or full international number
  onChange: (fullNumber: string, isValid: boolean, country: CountryPhoneData, nationalNumber: string) => void;
  defaultCountryCode?: string; // ISO code e.g. "IN", "US", "GB"
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  autoFocus?: boolean;
  className?: string;
  label?: string;
  error?: string | null;
}

export const CountryPhoneInput: React.FC<CountryPhoneInputProps> = ({
  value,
  onChange,
  defaultCountryCode = 'IN',
  placeholder,
  disabled = false,
  required = false,
  id = 'country-phone-input',
  autoFocus = false,
  className = '',
  label,
  error
}) => {
  // Initialize country from defaultCountryCode or parsed value
  const [selectedCountry, setSelectedCountry] = useState<CountryPhoneData>(() => {
    if (value && value.startsWith('+')) {
      const parsed = parseInternationalPhone(value);
      return parsed.country;
    }
    const match = COUNTRIES_PHONE_DATA.find((c) => c.code.toUpperCase() === defaultCountryCode.toUpperCase());
    return match || DEFAULT_COUNTRY;
  });

  const [nationalNumber, setNationalNumber] = useState<string>(() => {
    if (value && value.startsWith('+')) {
      const parsed = parseInternationalPhone(value);
      return parsed.nationalNumber;
    }
    return value ? value.replace(/\D/g, '') : '';
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync if value changes from outside (e.g. profile edit or prefill)
  useEffect(() => {
    if (value && value.startsWith('+')) {
      const parsed = parseInternationalPhone(value);
      setSelectedCountry(parsed.country);
      setNationalNumber(parsed.nationalNumber);
    }
  }, [value]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Auto focus search input when dropdown opens
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Filter countries by search
  const filteredCountries = COUNTRIES_PHONE_DATA.filter((c) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      c.name.toLowerCase().includes(query) ||
      c.dialCode.includes(query) ||
      c.code.toLowerCase().includes(query)
    );
  });

  const handleCountrySelect = (country: CountryPhoneData) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    setSearchQuery('');

    // Re-validate with new country
    const validation = validatePhoneNumber(nationalNumber, country);
    onChange(
      validation.formattedE164 || `${country.dialCode}${nationalNumber}`,
      validation.valid,
      country,
      nationalNumber
    );
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const digitsOnly = raw.replace(/\D/g, '').slice(0, selectedCountry.maxLength + 2);
    setNationalNumber(digitsOnly);

    const validation = validatePhoneNumber(digitsOnly, selectedCountry);
    onChange(
      validation.formattedE164 || `${selectedCountry.dialCode}${digitsOnly}`,
      validation.valid,
      selectedCountry,
      digitsOnly
    );
  };

  const validationResult = validatePhoneNumber(nationalNumber, selectedCountry);

  return (
    <div className={`country-phone-input-wrapper ${className}`} style={{ width: '100%', position: 'relative' }}>
      {label && (
        <label
          htmlFor={id}
          style={{
            display: 'block',
            fontSize: '0.88rem',
            fontWeight: 600,
            marginBottom: '6px',
            color: 'var(--text-primary)'
          }}
        >
          {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
        </label>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'rgba(11, 17, 32, 0.85)',
          border: error ? '1px solid var(--danger)' : '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          transition: 'all var(--transition-fast)',
          overflow: 'visible',
          position: 'relative'
        }}
      >
        {/* Country Picker Trigger */}
        <div ref={dropdownRef} style={{ position: 'relative', flexShrink: 0 }}>
          <button
            type="button"
            disabled={disabled}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-haspopup="listbox"
            aria-expanded={isDropdownOpen}
            aria-label={`Select country, currently ${selectedCountry.name} (${selectedCountry.dialCode})`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 12px',
              background: 'rgba(30, 41, 69, 0.4)',
              border: 'none',
              borderRight: '1px solid var(--border)',
              borderRadius: 'var(--radius-md) 0 0 var(--radius-md)',
              color: 'var(--text-primary)',
              cursor: disabled ? 'not-allowed' : 'pointer',
              fontSize: '0.95rem',
              fontWeight: 600,
              minHeight: '44px'
            }}
          >
            <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{selectedCountry.flag}</span>
            <span style={{ color: '#38bdf8', fontSize: '0.9rem', letterSpacing: '0.02em' }}>
              {selectedCountry.dialCode}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)', transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>

          {/* Country Selection Dropdown Modal / Popover */}
          {isDropdownOpen && (
            <div
              role="listbox"
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                left: 0,
                width: '320px',
                maxWidth: '90vw',
                maxHeight: '360px',
                backgroundColor: 'rgba(15, 23, 42, 0.98)',
                border: '1px solid rgba(99, 102, 241, 0.35)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.8), 0 0 20px rgba(99, 102, 241, 0.2)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                backdropFilter: 'blur(16px)',
                overflow: 'hidden'
              }}
            >
              {/* Search Bar */}
              <div style={{ padding: '8px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(30, 41, 69, 0.6)' }}>
                <Search size={16} color="#94a3b8" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search country or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '6px 4px',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    outline: 'none',
                    width: '100%'
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              {/* Country List */}
              <div style={{ overflowY: 'auto', flex: 1, padding: '4px' }}>
                {filteredCountries.length === 0 ? (
                  <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    No countries found
                  </div>
                ) : (
                  filteredCountries.map((c) => {
                    const isSelected = c.code === selectedCountry.code;
                    return (
                      <button
                        key={`${c.code}-${c.dialCode}`}
                        type="button"
                        onClick={() => handleCountrySelect(c)}
                        role="option"
                        aria-selected={isSelected}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 12px',
                          border: 'none',
                          borderRadius: 'var(--radius-md)',
                          background: isSelected ? 'rgba(99, 102, 241, 0.25)' : 'transparent',
                          color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: '0.88rem',
                          transition: 'background 0.15s'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.2rem' }}>{c.flag}</span>
                          <span style={{ fontWeight: isSelected ? 700 : 500 }}>{c.name}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ color: '#38bdf8', fontSize: '0.82rem', fontWeight: 600 }}>{c.dialCode}</span>
                          {isSelected && <Check size={14} color="#34d399" />}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* National Number Numeric Input */}
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="tel-national"
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          placeholder={placeholder || selectedCountry.formatPlaceholder}
          value={nationalNumber}
          onChange={handleNumberChange}
          style={{
            flex: 1,
            border: 'none',
            backgroundColor: 'transparent',
            padding: '10px 14px',
            fontSize: '0.95rem',
            color: 'var(--text-primary)',
            outline: 'none',
            borderRadius: '0 var(--radius-md) var(--radius-md) 0'
          }}
        />

        {/* Success/Error Indicator Icon */}
        <div style={{ paddingRight: '12px', display: 'flex', alignItems: 'center' }}>
          {nationalNumber && (
            validationResult.valid ? (
              <span title="Valid mobile number" style={{ display: 'inline-flex' }}>
                <Check size={16} color="#34d399" />
              </span>
            ) : (
              <span title={validationResult.error} style={{ display: 'inline-flex' }}>
                <AlertCircle size={16} color="#f87171" />
              </span>
            )
          )}
        </div>
      </div>

      {/* Helper / Error text */}
      {error ? (
        <span style={{ display: 'block', color: '#fca5a5', fontSize: '0.8rem', marginTop: '4px' }}>
          {error}
        </span>
      ) : nationalNumber && !validationResult.valid ? (
        <span style={{ display: 'block', color: '#fca5a5', fontSize: '0.8rem', marginTop: '4px' }}>
          {validationResult.error}
        </span>
      ) : (
        <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '4px' }}>
          Standard E.164 format: <strong style={{ color: '#93c5fd' }}>{selectedCountry.dialCode} {nationalNumber || selectedCountry.formatPlaceholder}</strong>
        </span>
      )}
    </div>
  );
};
