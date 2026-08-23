import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { ReminderCategory } from '../../types';

interface AddReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddReminderModal: React.FC<AddReminderModalProps> = ({ isOpen, onClose }) => {
  const { addReminder } = useAppData();
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('04:00 PM');
  const [category, setCategory] = useState<ReminderCategory>('activity');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addReminder({
      title: title.trim(),
      time,
      category,
      soundEnabled: true,
      frequency: 'daily'
    });

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Daily Routine Reminder</h2>
          <button className="btn btn-outline btn-icon" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>What should we remind you? *</label>
              <input
                type="text"
                required
                placeholder="e.g. Afternoon Tea with Family, Evening Walk"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Time *</label>
                <input
                  type="text"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReminderCategory)}
                  style={{ width: '100%', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '2px solid var(--border)' }}
                >
                  <option value="routine">🌿 Routine / Walk</option>
                  <option value="medication">💊 Medicine</option>
                  <option value="hydration">💧 Warm Water</option>
                  <option value="social">📞 Family Call</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={!title.trim()}>Save Reminder</button>
          </div>
        </form>
      </div>
    </div>
  );
};
