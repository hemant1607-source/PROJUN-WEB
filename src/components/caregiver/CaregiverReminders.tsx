import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Plus, Trash2, CheckCircle2, Clock, Bell, Volume2, ArrowLeft } from 'lucide-react';
import { ReminderCategory } from '../../types';

interface CaregiverRemindersProps {
  onBack: () => void;
}

export const CaregiverReminders: React.FC<CaregiverRemindersProps> = ({ onBack }) => {
  const { reminders, addReminder, deleteReminder, toggleReminder, elderlyProfile } = useAppData();
  const { playSound } = useAccessibility();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('08:30 AM');
  const [category, setCategory] = useState<ReminderCategory>('medication');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addReminder({
      title: title.trim(),
      time,
      category,
      soundEnabled,
      frequency: 'daily'
    });

    setTitle('');
    setIsAddOpen(false);
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', paddingBottom: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
        <div>
          <button className="btn btn-ghost" onClick={onBack} style={{ padding: 0, marginBottom: 'var(--space-1)', fontSize: '0.85rem' }}>
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <h1 style={{ fontSize: 'calc(1.6rem * var(--font-scale))' }}>Routine & Care Reminders</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Configuring daily care plan for {elderlyProfile.name}
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setIsAddOpen(true)}>
          <Plus size={18} />
          <span>Add Reminder</span>
        </button>
      </div>

      {/* Add Reminder Modal */}
      {isAddOpen && (
        <div className="modal-overlay" onClick={() => setIsAddOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Care Routine Reminder</h2>
              <button className="btn btn-outline btn-icon" onClick={() => setIsAddOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleAdd}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Reminder Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Take Blood Pressure Tablet with Warm Water"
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
                      placeholder="e.g. 08:30 AM"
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
                      <option value="medication">💊 Medication</option>
                      <option value="routine">🌿 Routine / Walk</option>
                      <option value="hydration">💧 Hydration / Water</option>
                      <option value="social">👨‍👩‍👧 Social / Family Call</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <input
                    type="checkbox"
                    id="soundCheck"
                    checked={soundEnabled}
                    onChange={(e) => setSoundEnabled(e.target.checked)}
                  />
                  <label htmlFor="soundCheck" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    Play gentle audio chime on elder's phone
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsAddOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={!title.trim()}>Save Reminder</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reminders List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {reminders.map((r) => (
          <div
            key={r.id}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: r.completed ? 'var(--success-surface)' : 'var(--surface)',
              border: `1px solid ${r.completed ? 'var(--success-light)' : 'var(--border)'}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <button
                className={`btn btn-icon ${r.completed ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => toggleReminder(r.id)}
                style={{ borderRadius: 'var(--radius-full)', width: '40px', height: '40px' }}
                aria-label={r.completed ? 'Mark pending' : 'Mark completed'}
              >
                <CheckCircle2 size={20} />
              </button>

              <div>
                <h3 style={{ fontSize: 'calc(1.1rem * var(--font-scale))', textDecoration: r.completed ? 'line-through' : 'none' }}>
                  {r.title}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <Clock size={14} /> {r.time} • <span style={{ textTransform: 'capitalize' }}>{r.category}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span className={`badge ${r.completed ? 'badge-success' : 'badge-primary'}`}>
                {r.completed ? 'Completed' : 'Pending'}
              </span>
              <button
                className="btn btn-outline btn-icon"
                onClick={() => deleteReminder(r.id)}
                style={{ color: 'var(--danger)', width: '36px', height: '36px' }}
                aria-label="Delete reminder"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
