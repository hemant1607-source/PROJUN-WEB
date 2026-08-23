import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Plus, Volume2, Heart, Calendar, MapPin, Sparkles, Image, Trash2, Play } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

interface MemoryJournalProps {
  onStartPhotoGame: () => void;
}

export const MemoryJournal: React.FC<MemoryJournalProps> = ({ onStartPhotoGame }) => {
  const { memoryPhotos, addMemoryPhoto, deleteMemoryPhoto } = useAppData();
  const { speak } = useAccessibility();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [year, setYear] = useState('2024');
  const [people, setPeople] = useState('Family');
  const [relationship, setRelationship] = useState('Loved Ones');
  const [location, setLocation] = useState('Home Garden');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addMemoryPhoto({
      title: title.trim(),
      description: description.trim(),
      photoUrl: photoUrl.trim() || 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80',
      year: year.trim(),
      peopleInPhoto: people.split(',').map((p) => p.trim()),
      relationship: relationship.trim(),
      location: location.trim()
    });

    setTitle('');
    setDescription('');
    setPhotoUrl('');
    setIsAddOpen(false);
  };

  return (
    <div className="container" style={{ maxWidth: '980px', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Header */}
      <ScrollReveal>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <div>
            <h1 style={{ fontSize: 'calc(2rem * var(--font-scale))', fontWeight: 800 }}>Memory & Photo Journal</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1rem * var(--font-scale))' }}>
              Cherished family moments, life stories, and gentle reminiscence.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsAddOpen(true)}>
            <Plus size={18} /> Add Memory Photo
          </button>
        </div>
      </ScrollReveal>

      {/* Hero Reminiscence Game Launcher */}
      <ScrollReveal delay={100}>
        <div
          className="card card-highlight cute-game-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--space-6)',
            flexWrap: 'wrap',
            gap: 'var(--space-4)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <div
              className="cute-game-badge"
              style={{
                fontSize: 'calc(2.5rem * var(--font-scale))',
                backgroundColor: 'rgba(99, 102, 241, 0.15)',
                padding: 'var(--space-3)',
                borderRadius: 'var(--radius-xl)'
              }}
            >
              📸
            </div>
            <div>
              <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', fontWeight: 800 }}>Photo Memory Recall Activity</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Identify beloved family members and celebrate happy memories.
              </p>
            </div>
          </div>

          <button className="btn btn-primary" onClick={onStartPhotoGame}>
            <Play size={18} /> Play Recall Activity
          </button>
        </div>
      </ScrollReveal>

      {/* Photos Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
        {memoryPhotos.map((photo, idx) => (
          <ScrollReveal key={photo.id} delay={150 + idx * 80}>
            <div
              className="card cute-game-card"
              style={{
                padding: 0,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <img
                src={photo.photoUrl}
                alt={photo.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{photo.title}</h4>
                  <button
                    className="btn btn-ghost btn-icon"
                    onClick={() => deleteMemoryPhoto(photo.id)}
                    title="Delete Memory"
                    style={{ color: 'var(--danger)', width: '28px', height: '28px', padding: 0 }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{photo.description}</p>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginTop: 'var(--space-2)' }}>
                  <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{photo.relationship}</span>
                  <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>{photo.location}</span>
                  <span className="badge badge-outline" style={{ fontSize: '0.72rem' }}>{photo.year}</span>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => speak(`${photo.title}. ${photo.description}. Taken in ${photo.location}, ${photo.year}.`)}
                  style={{ marginTop: 'var(--space-2)', fontSize: '0.82rem' }}
                >
                  <Volume2 size={15} /> Listen to Memory
                </button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Add Memory Modal */}
      {isAddOpen && (
        <div className="modal-overlay" onClick={() => setIsAddOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Cherished Memory Photo</h2>
              <button className="btn btn-outline btn-icon" onClick={() => setIsAddOpen(false)}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Memory Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Garden Morning Walk with Loved Ones"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="A joyful afternoon in the courtyard..."
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Relationship</label>
                    <input
                      type="text"
                      value={relationship}
                      onChange={(e) => setRelationship(e.target.value)}
                      placeholder="e.g. Grandchildren / Friends"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Year</label>
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="2024"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 700, marginBottom: '4px' }}>Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Delhi Courtyard"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsAddOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Memory</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
