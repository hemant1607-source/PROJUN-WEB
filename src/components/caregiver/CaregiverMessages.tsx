import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { Send, ArrowLeft, User, Heart } from 'lucide-react';

interface CaregiverMessagesProps {
  onBack: () => void;
}

export const CaregiverMessages: React.FC<CaregiverMessagesProps> = ({ onBack }) => {
  const { messages, sendMessage, elderlyProfile } = useAppData();
  const { currentUser } = useAuth();
  const [content, setContent] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    sendMessage(elderlyProfile.userId || 'patient-1', elderlyProfile.name, content.trim());
    setContent('');
  };

  return (
    <div className="container" style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', padding: 'var(--space-8) var(--space-4)' }}>
      <div>
        <button className="btn btn-ghost" onClick={onBack} style={{ padding: '4px 0', marginBottom: 'var(--space-2)', fontSize: '0.85rem' }}>
          <ArrowLeft size={16} /> Back to Mentor Hub
        </button>
        <h1 style={{ fontSize: 'calc(1.8rem * var(--font-scale))', fontWeight: 800 }}>Messages with {elderlyProfile.name}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Send encouraging notes directly to their home dashboard</p>
      </div>

      {/* Messages Thread */}
      <div
        className="card"
        style={{
          minHeight: '420px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 'var(--space-5)',
          border: '1px solid rgba(99, 102, 241, 0.25)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', overflowY: 'auto', maxHeight: '450px', paddingRight: 'var(--space-2)' }}>
          {messages.map((msg) => {
            const isMe = msg.senderId === currentUser?.id || msg.senderRole === 'CAREGIVER';
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '78%',
                  backgroundColor: isMe ? 'var(--primary)' : 'rgba(15, 23, 42, 0.9)',
                  color: isMe ? '#ffffff' : 'var(--text-primary)',
                  padding: 'var(--space-3) var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  borderBottomRightRadius: isMe ? 0 : 'var(--radius-lg)',
                  borderBottomLeftRadius: !isMe ? 0 : 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-sm)',
                  border: isMe ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid var(--border)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-3)', marginBottom: '2px', fontSize: '0.75rem', opacity: 0.85 }}>
                  <span style={{ fontWeight: 600 }}>{msg.senderName}</span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p style={{ fontSize: 'calc(0.98rem * var(--font-scale))', lineHeight: 1.45 }}>
                  {msg.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-4)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-3)' }}>
          <input
            type="text"
            placeholder="Type an encouraging message or routine reminder..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              flex: 1,
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)'
            }}
          />
          <button type="submit" className="btn btn-primary" disabled={!content.trim()}>
            <Send size={18} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
