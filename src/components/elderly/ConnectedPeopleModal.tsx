import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import {
  Users,
  X,
  UserPlus,
  ShieldCheck,
  ShieldAlert,
  Trash2,
  Send,
  CheckCircle2,
  Clock,
  KeyRound
} from 'lucide-react';

interface ConnectedPeopleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectedPeopleModal: React.FC<ConnectedPeopleModalProps> = ({ isOpen, onClose }) => {
  const {
    patientMentorConnections,
    connectionRequests,
    sendConnectionRequest,
    revokeConnection
  } = useAppData();

  const [targetUsername, setTargetUsername] = useState('');
  const [relationship, setRelationship] = useState('Daughter & Family Caregiver');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const res = sendConnectionRequest(targetUsername.trim(), 'MENTOR_LINK', relationship);
    if (res.success) {
      setStatusMessage({ type: 'success', text: `Connection request sent to @${targetUsername.trim()} successfully!` });
      setTargetUsername('');
    } else {
      setStatusMessage({ type: 'error', text: res.error || 'Failed to send connection request.' });
    }
  };

  const activeConnections = patientMentorConnections.filter((c) => c.status === 'ACCEPTED');
  const pendingRequests = connectionRequests.filter((r) => r.status === 'PENDING');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Users size={20} color="var(--primary)" />
            <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', fontWeight: 800 }}>
              Connected Mentors & Support Network
            </h3>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} style={{ width: '36px', height: '36px' }}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Active Connected Mentors */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="var(--success)" />
              Authorized Mentors ({activeConnections.length})
            </h4>

            {activeConnections.length === 0 ? (
              <div style={{ padding: 'var(--space-4)', border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-muted)' }}>
                No mentors connected yet. Send a request to your family member or caregiver below.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {activeConnections.map((conn) => (
                  <div
                    key={conn.id}
                    className="card"
                    style={{
                      padding: 'var(--space-4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: 'rgba(255,255,255,0.02)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{conn.mentorName}</span>
                        <span className="badge badge-primary">@{conn.mentorUsername}</span>
                      </div>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {conn.relationship} • Connected on {new Date(conn.connectedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      className="btn btn-outline"
                      onClick={() => {
                        if (confirm(`Are you sure you want to revoke data access from ${conn.mentorName}?`)) {
                          revokeConnection(conn.id);
                        }
                      }}
                      style={{ color: 'var(--danger)', borderColor: 'rgba(239,68,68,0.3)', fontSize: '0.82rem', padding: '6px 12px' }}
                    >
                      <Trash2 size={14} />
                      <span>Revoke Access</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Requests */}
          {pendingRequests.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={15} color="var(--warning)" />
                Pending Outgoing Requests ({pendingRequests.length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {pendingRequests.map((req) => (
                  <div
                    key={req.id}
                    style={{
                      padding: 'var(--space-3) var(--space-4)',
                      backgroundColor: 'rgba(245,158,11,0.06)',
                      border: '1px solid rgba(245,158,11,0.2)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>To: @{req.toUsername}</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>
                        Code: {req.connectionCode} • Waiting for acceptance
                      </span>
                    </div>
                    <span className="badge badge-warning">Pending</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add / Connect New Mentor Form */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-5)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <UserPlus size={16} color="var(--primary)" />
              Connect with a New Mentor / Family Member
            </h4>

            {statusMessage && (
              <div
                style={{
                  backgroundColor: statusMessage.type === 'success' ? 'var(--success-light)' : 'var(--danger-light)',
                  border: `1px solid ${statusMessage.type === 'success' ? 'var(--success)' : 'var(--danger)'}`,
                  color: statusMessage.type === 'success' ? '#34d399' : '#f87171',
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.88rem',
                  marginBottom: 'var(--space-3)'
                }}
              >
                {statusMessage.text}
              </div>
            )}

            <form onSubmit={handleSendRequest} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                  Mentor&apos;s Unique Username *
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontWeight: 700 }}>
                    @
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. mentor_user"
                    value={targetUsername}
                    onChange={(e) => setTargetUsername(e.target.value)}
                    style={{ paddingLeft: '28px' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                  Relationship *
                </label>
                <select value={relationship} onChange={(e) => setRelationship(e.target.value)}>
                  <option value="Daughter & Family Caregiver">Daughter & Family Caregiver</option>
                  <option value="Son">Son</option>
                  <option value="Spouse / Partner">Spouse / Partner</option>
                  <option value="Close Friend">Close Friend</option>
                  <option value="Support Volunteer">Support Volunteer</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }}>
                <Send size={16} />
                <span>SEND CONNECTION REQUEST</span>
              </button>
            </form>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
