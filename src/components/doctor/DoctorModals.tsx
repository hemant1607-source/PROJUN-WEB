import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { AppointmentType } from '../../types';

interface NewNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewClinicalNoteModal: React.FC<NewNoteModalProps> = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const [title, setTitle] = useState('Routine Cognitive & Wellness Check');
  const [content, setContent] = useState('');
  const [recommendations, setRecommendations] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    alert(`Clinical consultation note "${title}" recorded successfully.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Add Clinical Consultation Note</h2>
          <button className="btn btn-outline btn-icon" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Note Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Clinical Observations *</label>
              <textarea
                required
                rows={4}
                placeholder="Document cognitive domain observations, engagement consistency, and patient reported mood..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Rx / Care Recommendations</label>
              <input
                type="text"
                placeholder="e.g. Encourage daily morning walks and maintain 15-min hydration interval."
                value={recommendations}
                onChange={(e) => setRecommendations(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={!content.trim()}>Save Note</button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ScheduleAptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleAppointmentModal: React.FC<ScheduleAptModalProps> = ({ isOpen, onClose }) => {
  const [date, setDate] = useState('2026-08-30');
  const [time, setTime] = useState('11:00 AM');
  const [type, setType] = useState<AppointmentType>('IN_PERSON');
  const [notes, setNotes] = useState('Quarterly Cognitive Review & Routine Follow-up');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Appointment scheduled for ${date} at ${time}.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Schedule Consultation Appointment</h2>
          <button className="btn btn-outline btn-icon" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Date *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Time *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 11:00 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Consultation Format *</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AppointmentType)}
              >
                <option value="IN_PERSON">🏥 In-Person Clinical Visit</option>
                <option value="VIDEO">📹 Telehealth Video Consultation</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px', fontSize: '0.88rem' }}>Consultation Purpose / Agenda</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Confirm Appointment</button>
          </div>
        </form>
      </div>
    </div>
  );
};
