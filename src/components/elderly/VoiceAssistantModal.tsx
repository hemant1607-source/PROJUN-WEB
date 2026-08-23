import React, { useState } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { speechAssistantService, VoiceCommandAction } from '../../services/speechAssistantService';
import { Mic, MicOff, Volume2, Sparkles, X, ArrowRight } from 'lucide-react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (action: VoiceCommandAction) => void;
}

const COMMAND_SHORTCUTS: { action: VoiceCommandAction; label: string; icon: string }[] = [
  { action: 'START_ACTIVITY', label: '"Start today\'s activity"', icon: '🧠' },
  { action: 'SHOW_REMINDERS', label: '"Show my reminders"', icon: '🔔' },
  { action: 'OPEN_MEMORIES', label: '"Open memory journal"', icon: '📸' },
  { action: 'OPEN_GAMES', label: '"Show all 12 games"', icon: '🎮' },
  { action: 'GO_HOME', label: '"Go to home screen"', icon: '🏠' },
  { action: 'CALL_CAREGIVER', label: '"Call my caregiver"', icon: '❤️' }
];

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onExecuteCommand
}) => {
  const { speak, playSound } = useAccessibility();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  if (!isOpen) return null;

  const handleStartListening = () => {
    playSound('tap');
    setIsListening(true);
    setTranscript('Listening for your voice...');

    // If browser supports webkitSpeechRecognition
    const SpeechRecognition = (window as unknown as { SpeechRecognition: any; webkitSpeechRecognition: any }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition: any }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const spoken = event.results[0][0].transcript;
          setTranscript(`Heard: "${spoken}"`);
          const command = speechAssistantService.parseVoiceCommand(spoken);
          if (command) {
            speak(`Executing: ${spoken}`);
            setTimeout(() => {
              onExecuteCommand(command);
              onClose();
            }, 800);
          } else {
            speak(`I heard "${spoken}". Tap one of the suggestions below.`);
          }
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
          setTranscript('Could not detect voice. Please tap a command below.');
        };

        recognition.start();
      } catch {
        simulateVoiceResult();
      }
    } else {
      simulateVoiceResult();
    }
  };

  const simulateVoiceResult = () => {
    setTimeout(() => {
      setTranscript('Simulated: "Start today\'s activity"');
      speak('Starting today\'s cognitive activity.');
      setTimeout(() => {
        onExecuteCommand('START_ACTIVITY');
        onClose();
      }, 1000);
    }, 1500);
  };

  const handleCommandClick = (action: VoiceCommandAction, label: string) => {
    playSound('tap');
    speak(`Opening ${label}`);
    onExecuteCommand(action);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" style={{ maxWidth: '540px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: '1.6rem' }}>🎙️</span>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))' }}>PROJUN Voice Assistant</h2>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Speak or tap a command</span>
            </div>
          </div>
          <button className="btn btn-outline btn-icon" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', alignItems: 'center' }}>
          {/* Big Microphone Tap Button */}
          <button
            className={`btn ${isListening ? 'btn-primary' : 'btn-outline'}`}
            onClick={handleStartListening}
            style={{
              width: '100px',
              height: '100px',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isListening ? '0 0 30px rgba(13, 148, 136, 0.5)' : 'var(--shadow-md)',
              border: '3px solid var(--primary)',
              transform: isListening ? 'scale(1.08)' : 'none'
            }}
            aria-label="Activate voice listening"
          >
            {isListening ? <Mic size={42} color="#ffffff" className="animate-pulse" /> : <Mic size={42} color="var(--primary)" />}
          </button>

          <p style={{ fontWeight: 700, color: 'var(--primary)', textAlign: 'center', fontSize: 'calc(1.1rem * var(--font-scale))' }}>
            {transcript || 'Tap the microphone and speak naturally'}
          </p>

          {/* Quick Voice Command Buttons */}
          <div style={{ width: '100%' }}>
            <h4 style={{ fontSize: 'calc(1rem * var(--font-scale))', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)' }}>
              Or tap a common command:
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
              {COMMAND_SHORTCUTS.map((cmd, idx) => (
                <button
                  key={idx}
                  className="btn btn-outline"
                  onClick={() => handleCommandClick(cmd.action, cmd.label)}
                  style={{
                    padding: 'var(--space-3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: 'var(--space-2)',
                    fontSize: 'calc(0.9rem * var(--font-scale))'
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{cmd.icon}</span>
                  <span>{cmd.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose} style={{ width: '100%' }}>
            Close Voice Assistant
          </button>
        </div>
      </div>
    </div>
  );
};
