// Voice assistant and speech synthesis service for elderly accessibility

export type VoiceCommandAction = 
  | 'GO_HOME' 
  | 'START_ACTIVITY' 
  | 'SHOW_REMINDERS' 
  | 'OPEN_MEMORIES' 
  | 'OPEN_GAMES' 
  | 'CALL_CAREGIVER' 
  | 'TRIGGER_SOS' 
  | 'READ_ALOUD';

export const speechAssistantService = {
  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  speak(text: string, enabled = true, onEnd?: () => void) {
    if (!enabled || !this.isSupported()) {
      if (onEnd) onEnd();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.88; // Unhurried, clear pace for elderly clarity
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const friendlyVoice = voices.find(
        (v) => (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('English')) && v.lang.startsWith('en')
      );
      if (friendlyVoice) {
        utterance.voice = friendlyVoice;
      }

      if (onEnd) {
        utterance.onend = () => onEnd();
        utterance.onerror = () => onEnd();
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      if (onEnd) onEnd();
    }
  },

  stop() {
    if (this.isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  },

  /**
   * Parse spoken text into actionable command
   */
  parseVoiceCommand(transcript: string): VoiceCommandAction | null {
    const text = transcript.toLowerCase();

    if (text.includes('home') || text.includes('dashboard') || text.includes('main page')) {
      return 'GO_HOME';
    }
    if (text.includes('start') || text.includes('today') || text.includes('play') || text.includes('exercise')) {
      return 'START_ACTIVITY';
    }
    if (text.includes('reminder') || text.includes('medicine') || text.includes('schedule') || text.includes('routine')) {
      return 'SHOW_REMINDERS';
    }
    if (text.includes('memory') || text.includes('photo') || text.includes('album') || text.includes('reminiscence')) {
      return 'OPEN_MEMORIES';
    }
    if (text.includes('game') || text.includes('puzzle') || text.includes('activities')) {
      return 'OPEN_GAMES';
    }
    if (text.includes('call') || text.includes('caregiver') || text.includes('mentor') || text.includes('family') || text.includes('support')) {
      return 'CALL_CAREGIVER';
    }
    if (text.includes('sos') || text.includes('help') || text.includes('emergency')) {
      return 'TRIGGER_SOS';
    }
    if (text.includes('read') || text.includes('speak') || text.includes('hear')) {
      return 'READ_ALOUD';
    }

    return null;
  }
};
