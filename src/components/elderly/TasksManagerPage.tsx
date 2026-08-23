import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Reminder, ReminderCategory } from '../../types';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Circle,
  Plus,
  Clock,
  Pill,
  Droplets,
  Utensils,
  Brain,
  Phone,
  Footprints,
  Calendar,
  Volume2,
  Trash2,
  Sparkles,
  Flame,
  ArrowLeft,
  Filter
} from 'lucide-react';

interface TasksManagerPageProps {
  onBack: () => void;
  onNavigateGame?: (gameType: any) => void;
}

const CATEGORY_MAP: Record<ReminderCategory, { label: string; icon: React.ReactNode; color: string }> = {
  medication: { label: 'Medication', icon: <Pill size={18} />, color: '#ec4899' },
  hydration: { label: 'Hydration', icon: <Droplets size={18} />, color: '#0ea5e9' },
  meal: { label: 'Nutritious Meal', icon: <Utensils size={18} />, color: '#f59e0b' },
  activity: { label: 'Mind Workout', icon: <Brain size={18} />, color: '#8b5cf6' },
  family: { label: 'Mentor / Family Call', icon: <Phone size={18} />, color: '#10b981' },
  appointment: { label: 'Health Consultation', icon: <Calendar size={18} />, color: '#38bdf8' },
  walk: { label: 'Gentle Walk & Stretch', icon: <Footprints size={18} />, color: '#14b8a6' }
};

export const TasksManagerPage: React.FC<TasksManagerPageProps> = ({ onBack, onNavigateGame }) => {
  const { reminders, toggleReminder, addReminder, deleteReminder, elderlyProfile } = useAppData();
  const { playSound } = useAccessibility();

  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New task modal states
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00 AM');
  const [newCategory, setNewCategory] = useState<ReminderCategory>('medication');
  const [newNote, setNewNote] = useState('');

  const completedCount = reminders.filter((r) => r.completed).length;
  const totalCount = reminders.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleToggle = (id: string, currentlyCompleted: boolean) => {
    toggleReminder(id);
    if (!currentlyCompleted) {
      playSound('success');
      // If all tasks are completed, trigger celebration confetti
      if (completedCount + 1 === totalCount) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } else {
      playSound('tap');
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addReminder({
      title: newTitle.trim(),
      time: newTime,
      category: newCategory,
      frequency: 'daily',
      note: newNote.trim() || undefined,
      soundEnabled: true
    });

    playSound('success');
    setNewTitle('');
    setNewNote('');
    setIsAddModalOpen(false);
  };

  const filteredReminders = reminders.filter((r) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'COMPLETED') return r.completed;
    if (activeFilter === 'PENDING') return !r.completed;
    if (activeFilter === 'MEDICATION') return r.category === 'medication';
    if (activeFilter === 'BRAIN') return r.category === 'activity';
    if (activeFilter === 'HABITS') return r.category === 'walk' || r.category === 'hydration' || r.category === 'meal';
    return true;
  });

  const todayDateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="container" style={{ maxWidth: '880px', padding: 'var(--space-8) var(--space-4)' }}>
      
      {/* Top Header Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setIsAddModalOpen(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Plus size={18} />
          <span>Add New Routine Task</span>
        </button>
      </div>

      {/* Hero Progress Banner */}
      <div
        className="card"
        style={{
          padding: 'var(--space-6) var(--space-8)',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          marginBottom: 'var(--space-8)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontSize: '0.88rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Calendar size={16} />
              <span>{todayDateStr}</span>
            </div>
            <h1 style={{ fontSize: 'calc(1.8rem * var(--font-scale))', fontWeight: 800, marginTop: '4px' }}>
              Daily Tasks & Wellness Routine
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '2px' }}>
              Gentle step-by-step checklist to maintain healthy habits, medications, and cognitive agility.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: progressPercent === 100 ? '#34d399' : 'var(--text-primary)' }}>
                {completedCount} / {totalCount} Done
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {progressPercent}% Complete
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '6px 12px',
                borderRadius: '16px',
                color: '#f87171',
                fontWeight: 700,
                fontSize: '0.88rem'
              }}
            >
              <Flame size={18} fill="#f87171" color="#f87171" />
              <span>{elderlyProfile?.streakDays || 1} Day Streak</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginTop: 'var(--space-5)', height: '10px', backgroundColor: 'rgba(15, 23, 42, 0.6)', borderRadius: '6px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              backgroundColor: progressPercent === 100 ? '#34d399' : 'var(--primary)',
              borderRadius: '6px',
              transition: 'width 0.4s ease'
            }}
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
        {[
          { key: 'ALL', label: 'All Tasks' },
          { key: 'PENDING', label: 'To-Do' },
          { key: 'MEDICATION', label: '💊 Medication' },
          { key: 'BRAIN', label: '🧠 Brain Games' },
          { key: 'HABITS', label: '🚶 Daily Habits' },
          { key: 'COMPLETED', label: '✓ Completed' }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`btn ${activeFilter === tab.key ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => {
              setActiveFilter(tab.key);
              playSound('tap');
            }}
            style={{ fontSize: '0.84rem', padding: '6px 14px', borderRadius: '20px', minHeight: 'auto', whiteSpace: 'nowrap' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {filteredReminders.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
            <Sparkles size={36} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>No tasks in this category</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              All caught up! You can add a new custom routine task or switch filters.
            </p>
          </div>
        ) : (
          filteredReminders.map((reminder) => {
            const catInfo = CATEGORY_MAP[reminder.category] || CATEGORY_MAP.activity;
            return (
              <div
                key={reminder.id}
                className="card"
                style={{
                  padding: 'var(--space-4) var(--space-6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-4)',
                  backgroundColor: reminder.completed ? 'rgba(15, 23, 42, 0.4)' : 'var(--surface)',
                  border: reminder.completed ? '1px solid rgba(52, 211, 153, 0.25)' : '1px solid var(--border)',
                  opacity: reminder.completed ? 0.75 : 1,
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flex: 1 }}>
                  {/* Large Senior-Friendly Checkbox */}
                  <button
                    type="button"
                    onClick={() => handleToggle(reminder.id, reminder.completed)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      color: reminder.completed ? '#34d399' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title={reminder.completed ? 'Mark as incomplete' : 'Mark as completed'}
                  >
                    {reminder.completed ? <CheckCircle2 size={32} /> : <Circle size={32} />}
                  </button>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: 'calc(1.1rem * var(--font-scale))',
                          fontWeight: 700,
                          textDecoration: reminder.completed ? 'line-through' : 'none',
                          color: reminder.completed ? 'var(--text-muted)' : 'var(--text-primary)'
                        }}
                      >
                        {reminder.title}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          backgroundColor: `${catInfo.color}20`,
                          color: catInfo.color,
                          border: `1px solid ${catInfo.color}40`,
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: 700
                        }}
                      >
                        {catInfo.icon}
                        <span>{catInfo.label}</span>
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} color="#38bdf8" />
                        <span>{reminder.time}</span>
                      </span>
                      {reminder.note && <span>• {reminder.note}</span>}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {reminder.category === 'activity' && onNavigateGame && !reminder.completed && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => onNavigateGame('memory-match')}
                      style={{ fontSize: '0.8rem', padding: '6px 10px', minHeight: 'auto' }}
                    >
                      Play Activity
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      deleteReminder(reminder.id);
                      playSound('tap');
                    }}
                    style={{ color: '#f87171', padding: '6px' }}
                    title="Delete task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '4px' }}>
              Add Daily Routine Task
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 'var(--space-6)' }}>
              Create a personalized reminder or routine habit for your daily schedule.
            </p>

            <form onSubmit={handleCreateTask} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                  Task Title *
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Morning Blood Pressure Medication"
                  required
                  autoFocus
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                    Scheduled Time
                  </label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 08:30 AM"
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                    Category
                  </label>
                  <select value={newCategory} onChange={(e) => setNewCategory(e.target.value as ReminderCategory)}>
                    <option value="medication">💊 Medication</option>
                    <option value="hydration">💧 Hydration / Water</option>
                    <option value="meal">🥗 Nutritious Meal</option>
                    <option value="activity">🧠 Mind Game Workout</option>
                    <option value="walk">🚶 Gentle Walk</option>
                    <option value="family">📞 Family / Mentor Call</option>
                    <option value="appointment">🩺 Doctor Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                  Note / Instruction (Optional)
                </label>
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="e.g. Take with warm water after breakfast"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setIsAddModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
