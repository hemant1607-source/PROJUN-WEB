import React, { createContext, useContext, useState, useEffect } from 'react';
import { AccessibilitySettings, TextSize } from '../types';
import { storageService } from '../services/storageService';
import { soundService } from '../services/soundService';
import { speechAssistantService } from '../services/speechAssistantService';
import { nativeService } from '../services/nativeService';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  setTextSize: (size: TextSize) => void;
  toggleHighContrast: () => void;
  toggleSoundEffects: () => void;
  toggleVoiceNarration: () => void;
  toggleReducedMotion: () => void;
  speak: (text: string, onEnd?: () => void) => void;
  stopSpeaking: () => void;
  playSound: (type: 'tap' | 'flip' | 'success' | 'tryAgain' | 'reminder') => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    return storageService.getAccessibilitySettings();
  });

  useEffect(() => {
    storageService.saveAccessibilitySettings(settings);

    // Apply global root dataset attributes for CSS tokens
    const root = document.documentElement;
    root.setAttribute('data-text-size', settings.textSize);
    root.setAttribute('data-high-contrast', settings.highContrast ? 'true' : 'false');
    root.setAttribute('data-reduced-motion', settings.reducedMotion ? 'true' : 'false');
  }, [settings]);

  const setTextSize = (textSize: TextSize) => {
    setSettings((prev) => ({ ...prev, textSize }));
    soundService.playTap(settings.soundEffects);
  };

  const toggleHighContrast = () => {
    setSettings((prev) => ({ ...prev, highContrast: !prev.highContrast }));
    soundService.playTap(settings.soundEffects);
  };

  const toggleSoundEffects = () => {
    const next = !settings.soundEffects;
    setSettings((prev) => ({ ...prev, soundEffects: next }));
    if (next) soundService.playTap(true);
  };

  const toggleVoiceNarration = () => {
    const next = !settings.voiceNarration;
    setSettings((prev) => ({ ...prev, voiceNarration: next }));
    soundService.playTap(settings.soundEffects);
    if (!next) {
      speechAssistantService.stop();
    }
  };

  const toggleReducedMotion = () => {
    setSettings((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
    soundService.playTap(settings.soundEffects);
  };

  const speak = (text: string, onEnd?: () => void) => {
    speechAssistantService.speak(text, settings.voiceNarration, onEnd);
  };

  const stopSpeaking = () => {
    speechAssistantService.stop();
  };

  const playSound = (type: 'tap' | 'flip' | 'success' | 'tryAgain' | 'reminder') => {
    if (!settings.soundEffects) return;
    switch (type) {
      case 'tap': 
        soundService.playTap(true); 
        nativeService.hapticTap();
        break;
      case 'flip': 
        soundService.playFlip(true); 
        nativeService.hapticTap();
        break;
      case 'success': 
        soundService.playSuccess(true); 
        nativeService.hapticSuccess();
        break;
      case 'tryAgain': 
        soundService.playGentleTryAgain(true); 
        nativeService.hapticWarning();
        break;
      case 'reminder': 
        soundService.playReminderChime(true); 
        nativeService.hapticSuccess();
        break;
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        setTextSize,
        toggleHighContrast,
        toggleSoundEffects,
        toggleVoiceNarration,
        toggleReducedMotion,
        speak,
        stopSpeaking,
        playSound
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextType => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
