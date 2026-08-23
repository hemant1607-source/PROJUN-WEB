import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Check, Plus, Bell, Clock } from 'lucide-react';
import { ReminderCategory } from '../../types';

interface ReminderWidgetProps {
  onOpenAddModal: () => void;
  onViewAll: () => void;
}

const CATEGORY_ICONS: Record<ReminderCategory, string> = {
  medication: '💊',
  hydration: '💧',
  meal: '🍲',
  activity: '🧠',
  walk: '🚶‍♂️',
  family: '📞',
  appointment: '🩺'
};

export const ReminderWidget: React.FC<ReminderWidgetProps> = ({ onOpenAddModal, onViewAll }) => {
  const { reminders, toggleReminder } = useAppData();
  const { playSound } = useAccessibility();

  const displayedReminders = reminders.slice(0, 4);
  const completedCount = reminders.filter((r) => r.completed).length;

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: '1.4rem' }}>🔔</span>
          <div>
            <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))' }}>Today&apos;s Routine Checklist</h3>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {completedCount} of {reminders.length} tasks finished
            </span>
          </div>
        </div>

        <button
          className="btn btn-outline"
          onClick={onOpenAddModal}
          style={{ padding: 'var(--space-2) var(--space-3)', fontSize: '0.85rem' }}
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {displayedReminders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--text-muted)' }}>
            No routine tasks scheduled for today. Your schedule is clear.
          </div>
        ) : (
          displayedReminders.map((rem) => {
            const icon = CATEGORY_ICONS[rem.category] || '🔔';
            return (
              <div
                key={rem.id}
                className={`reminder-item ${rem.completed ? 'completed' : ''}`}
                onClick={() => toggleReminder(rem.id)}
                role="checkbox"
                aria-checked={rem.completed}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleReminder(rem.id);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1 }}>
                  <div className="reminder-checkbox">
                    {rem.completed && <Check size={20} strokeWidth={3} />}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 'calc(1.05rem * var(--font-scale))',
                          textDecoration: rem.completed ? 'line-through' : 'none',
                          color: rem.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                        }}
                      >
                        {rem.title}
                      </span>
                    </div>
                    {rem.note && (
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '2px' }}>
                        {rem.note}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className="badge badge-outline"
                  style={{
                    fontSize: '0.8rem',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Clock size={12} />
                  <span>{rem.time}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {reminders.length > 4 && (
        <button
          className="btn btn-outline"
          onClick={onViewAll}
          style={{ width: '100%', marginTop: 'var(--space-3)' }}
        >
          View All {reminders.length} Tasks
        </button>
      )}
    </div>
  );
};
