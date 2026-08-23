export interface CountryPhoneData {
  name: string;
  code: string; // ISO 2-letter country code (e.g. "US", "IN", "GB")
  dialCode: string; // Dialing prefix (e.g. "+1", "+91", "+44")
  flag: string; // Flag emoji
  minLength: number;
  maxLength: number;
  formatPlaceholder: string;
}

export const COUNTRIES_PHONE_DATA: CountryPhoneData[] = [
  { name: 'India', code: 'IN', dialCode: '+91', flag: '🇮🇳', minLength: 10, maxLength: 10, formatPlaceholder: '98765 43210' },
  { name: 'United States', code: 'US', dialCode: '+1', flag: '🇺🇸', minLength: 10, maxLength: 10, formatPlaceholder: '555 123 4567' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44', flag: '🇬🇧', minLength: 10, maxLength: 11, formatPlaceholder: '7911 123456' },
  { name: 'Canada', code: 'CA', dialCode: '+1', flag: '🇨🇦', minLength: 10, maxLength: 10, formatPlaceholder: '555 234 5678' },
  { name: 'Australia', code: 'AU', dialCode: '+61', flag: '🇦🇺', minLength: 9, maxLength: 9, formatPlaceholder: '412 345 678' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '+971', flag: '🇦🇪', minLength: 9, maxLength: 9, formatPlaceholder: '50 123 4567' },
  { name: 'Germany', code: 'DE', dialCode: '+49', flag: '🇩🇪', minLength: 10, maxLength: 11, formatPlaceholder: '151 23456789' },
  { name: 'France', code: 'FR', dialCode: '+33', flag: '🇫🇷', minLength: 9, maxLength: 9, formatPlaceholder: '6 12 34 56 78' },
  { name: 'Japan', code: 'JP', dialCode: '+81', flag: '🇯🇵', minLength: 10, maxLength: 11, formatPlaceholder: '90 1234 5678' },
  { name: 'Singapore', code: 'SG', dialCode: '+65', flag: '🇸🇬', minLength: 8, maxLength: 8, formatPlaceholder: '8123 4567' },
  { name: 'Saudi Arabia', code: 'SA', dialCode: '+966', flag: '🇸🇦', minLength: 9, maxLength: 9, formatPlaceholder: '50 123 4567' },
  { name: 'New Zealand', code: 'NZ', dialCode: '+64', flag: '🇳🇿', minLength: 9, maxLength: 10, formatPlaceholder: '21 123 4567' },
  { name: 'South Africa', code: 'ZA', dialCode: '+27', flag: '🇿🇦', minLength: 9, maxLength: 9, formatPlaceholder: '71 123 4567' },
  { name: 'Brazil', code: 'BR', dialCode: '+55', flag: '🇧🇷', minLength: 10, maxLength: 11, formatPlaceholder: '11 91234 5678' },
  { name: 'China', code: 'CN', dialCode: '+86', flag: '🇨🇳', minLength: 11, maxLength: 11, formatPlaceholder: '138 0013 8000' },
  { name: 'Italy', code: 'IT', dialCode: '+39', flag: '🇮🇹', minLength: 9, maxLength: 10, formatPlaceholder: '312 345 6789' },
  { name: 'Spain', code: 'ES', dialCode: '+34', flag: '🇪🇸', minLength: 9, maxLength: 9, formatPlaceholder: '612 34 56 78' },
  { name: 'Netherlands', code: 'NL', dialCode: '+31', flag: '🇳🇱', minLength: 9, maxLength: 9, formatPlaceholder: '6 12345678' },
  { name: 'Switzerland', code: 'CH', dialCode: '+41', flag: '🇨🇭', minLength: 9, maxLength: 9, formatPlaceholder: '78 123 45 67' },
  { name: 'Sweden', code: 'SE', dialCode: '+46', flag: '🇸🇪', minLength: 9, maxLength: 9, formatPlaceholder: '70 123 45 67' },
  { name: 'Norway', code: 'NO', dialCode: '+47', flag: '🇳🇴', minLength: 8, maxLength: 8, formatPlaceholder: '412 34 567' },
  { name: 'Denmark', code: 'DK', dialCode: '+45', flag: '🇩🇰', minLength: 8, maxLength: 8, formatPlaceholder: '20 12 34 56' },
  { name: 'Finland', code: 'FI', dialCode: '+358', flag: '🇫🇮', minLength: 9, maxLength: 10, formatPlaceholder: '40 123 4567' },
  { name: 'Ireland', code: 'IE', dialCode: '+353', flag: '🇮🇪', minLength: 9, maxLength: 9, formatPlaceholder: '87 123 4567' },
  { name: 'Belgium', code: 'BE', dialCode: '+32', flag: '🇧🇪', minLength: 9, maxLength: 9, formatPlaceholder: '470 12 34 56' },
  { name: 'Austria', code: 'AT', dialCode: '+43', flag: '🇦🇹', minLength: 10, maxLength: 11, formatPlaceholder: '664 1234567' },
  { name: 'Poland', code: 'PL', dialCode: '+48', flag: '🇵🇱', minLength: 9, maxLength: 9, formatPlaceholder: '512 345 678' },
  { name: 'Portugal', code: 'PT', dialCode: '+351', flag: '🇵🇹', minLength: 9, maxLength: 9, formatPlaceholder: '912 345 678' },
  { name: 'Greece', code: 'GR', dialCode: '+30', flag: '🇬🇷', minLength: 10, maxLength: 10, formatPlaceholder: '691 234 5678' },
  { name: 'Turkey', code: 'TR', dialCode: '+90', flag: '🇹🇷', minLength: 10, maxLength: 10, formatPlaceholder: '532 123 4567' },
  { name: 'Israel', code: 'IL', dialCode: '+972', flag: '🇮🇱', minLength: 9, maxLength: 9, formatPlaceholder: '50 123 4567' },
  { name: 'Egypt', code: 'EG', dialCode: '+20', flag: '🇪🇬', minLength: 10, maxLength: 10, formatPlaceholder: '10 1234 5678' },
  { name: 'Nigeria', code: 'NG', dialCode: '+234', flag: '🇳🇬', minLength: 10, maxLength: 10, formatPlaceholder: '802 123 4567' },
  { name: 'Kenya', code: 'KE', dialCode: '+254', flag: '🇰🇪', minLength: 9, maxLength: 9, formatPlaceholder: '712 345678' },
  { name: 'Mexico', code: 'MX', dialCode: '+52', flag: '🇲🇽', minLength: 10, maxLength: 10, formatPlaceholder: '55 1234 5678' },
  { name: 'Argentina', code: 'AR', dialCode: '+54', flag: '🇦🇷', minLength: 10, maxLength: 11, formatPlaceholder: '9 11 1234 5678' },
  { name: 'Chile', code: 'CL', dialCode: '+56', flag: '🇨🇱', minLength: 9, maxLength: 9, formatPlaceholder: '9 1234 5678' },
  { name: 'Colombia', code: 'CO', dialCode: '+57', flag: '🇨🇴', minLength: 10, maxLength: 10, formatPlaceholder: '300 123 4567' },
  { name: 'Malaysia', code: 'MY', dialCode: '+60', flag: '🇲🇾', minLength: 9, maxLength: 10, formatPlaceholder: '12 345 6789' },
  { name: 'Indonesia', code: 'ID', dialCode: '+62', flag: '🇮🇩', minLength: 9, maxLength: 12, formatPlaceholder: '812 3456 7890' },
  { name: 'Thailand', code: 'TH', dialCode: '+66', flag: '🇹🇭', minLength: 9, maxLength: 9, formatPlaceholder: '81 234 5678' },
  { name: 'Vietnam', code: 'VN', dialCode: '+84', flag: '🇻🇳', minLength: 9, maxLength: 10, formatPlaceholder: '91 234 5678' },
  { name: 'Philippines', code: 'PH', dialCode: '+63', flag: '🇵🇭', minLength: 10, maxLength: 10, formatPlaceholder: '917 123 4567' },
  { name: 'Pakistan', code: 'PK', dialCode: '+92', flag: '🇵🇰', minLength: 10, maxLength: 10, formatPlaceholder: '300 1234567' },
  { name: 'Bangladesh', code: 'BD', dialCode: '+880', flag: '🇧🇩', minLength: 10, maxLength: 10, formatPlaceholder: '1712 345678' },
  { name: 'Sri Lanka', code: 'LK', dialCode: '+94', flag: '🇱🇰', minLength: 9, maxLength: 9, formatPlaceholder: '71 234 5678' },
  { name: 'Nepal', code: 'NP', dialCode: '+977', flag: '🇳🇵', minLength: 10, maxLength: 10, formatPlaceholder: '984 1234567' },
  { name: 'Qatar', code: 'QA', dialCode: '+974', flag: '🇶🇦', minLength: 8, maxLength: 8, formatPlaceholder: '3312 3456' },
  { name: 'Kuwait', code: 'KW', dialCode: '+965', flag: '🇰🇼', minLength: 8, maxLength: 8, formatPlaceholder: '9123 4567' },
  { name: 'Oman', code: 'OM', dialCode: '+968', flag: '🇴🇲', minLength: 8, maxLength: 8, formatPlaceholder: '9123 4567' },
  { name: 'Bahrain', code: 'BH', dialCode: '+973', flag: '🇧🇭', minLength: 8, maxLength: 8, formatPlaceholder: '3600 1234' },
  { name: 'South Korea', code: 'KR', dialCode: '+82', flag: '🇰🇷', minLength: 9, maxLength: 10, formatPlaceholder: '10 1234 5678' },
  { name: 'Hong Kong', code: 'HK', dialCode: '+852', flag: '🇭🇰', minLength: 8, maxLength: 8, formatPlaceholder: '9123 4567' },
  { name: 'Taiwan', code: 'TW', dialCode: '+886', flag: '🇹🇼', minLength: 9, maxLength: 9, formatPlaceholder: '912 345 678' },
  { name: 'Russia', code: 'RU', dialCode: '+7', flag: '🇷🇺', minLength: 10, maxLength: 10, formatPlaceholder: '912 345 6789' }
];

export const DEFAULT_COUNTRY: CountryPhoneData = COUNTRIES_PHONE_DATA[0]; // India as initial default, fully switchable to any

/**
 * Validates a national phone number according to country rules.
 */
export function validatePhoneNumber(
  nationalNumber: string,
  country: CountryPhoneData
): { valid: boolean; error?: string; formattedE164?: string; fullFormatted?: string } {
  // Strip all non-digit characters
  const digitsOnly = nationalNumber.replace(/\D/g, '');

  if (!digitsOnly) {
    return { valid: false, error: 'Please enter a mobile phone number.' };
  }

  // Check minimum & maximum length for the selected country
  if (digitsOnly.length < country.minLength) {
    return {
      valid: false,
      error: `Mobile number for ${country.name} must be at least ${country.minLength} digits (entered ${digitsOnly.length}).`
    };
  }

  if (digitsOnly.length > country.maxLength) {
    return {
      valid: false,
      error: `Mobile number for ${country.name} cannot exceed ${country.maxLength} digits (entered ${digitsOnly.length}).`
    };
  }

  // Format E.164: e.g. +919876543210 or +15551234567
  const formattedE164 = `${country.dialCode}${digitsOnly}`;
  const fullFormatted = `${country.dialCode} ${digitsOnly}`;

  return {
    valid: true,
    formattedE164,
    fullFormatted
  };
}

/**
 * Parses an existing full international phone number string to extract country & national number.
 */
export function parseInternationalPhone(fullPhone: string): { country: CountryPhoneData; nationalNumber: string } {
  if (!fullPhone) return { country: DEFAULT_COUNTRY, nationalNumber: '' };

  const clean = fullPhone.trim();
  
  // Sort countries by dialCode length descending to match longest prefixes first (e.g. +971 before +9)
  const sorted = [...COUNTRIES_PHONE_DATA].sort((a, b) => b.dialCode.length - a.dialCode.length);

  for (const c of sorted) {
    if (clean.startsWith(c.dialCode)) {
      const rest = clean.slice(c.dialCode.length).replace(/\D/g, '');
      return { country: c, nationalNumber: rest };
    }
  }

  // Fallback: check if raw numbers start with country dial digits
  const rawDigits = clean.replace(/\D/g, '');
  for (const c of sorted) {
    const dialDigits = c.dialCode.replace(/\D/g, '');
    if (rawDigits.startsWith(dialDigits) && rawDigits.length > dialDigits.length) {
      return { country: c, nationalNumber: rawDigits.slice(dialDigits.length) };
    }
  }

  return { country: DEFAULT_COUNTRY, nationalNumber: clean.replace(/\D/g, '') };
}

/**
 * Normalizes any phone query for search and account match across all formats
 */
export function normalizePhoneForSearch(input: string): string {
  return input.replace(/[^0-9+]/g, '');
}
