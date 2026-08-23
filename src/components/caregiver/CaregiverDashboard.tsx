import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Heart,
  TrendingUp,
  MessageSquare,
  Calendar,
  Sparkles,
  UserPlus,
  Send,
  ShieldCheck,
  Flame,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { ScrollReveal } from '../common/ScrollReveal';

interface CaregiverDashboardProps {
  onNavigateToMessages: () => void;
  onNavigateToReminders: () => void;
  onNavigateToPatientDetail: () => void;
}

export const CaregiverDashboard: React.FC<CaregiverDashboardProps> = ({
  onNavigateToMessages,
  onNavigateToReminders
}) => {
  const { currentUser } = useAuth();
  const {
    patientMentorConnections,
    connectionRequests,
    acceptConnectionRequest,
    rejectConnectionRequest,
    sendConnectionRequest,
    elderlyProfile,
    reminders,
    moodEntries,
    domainScores,
    pastSessions
  } = useAppData();

  const [connectUsername, setConnectUsername] = useState('');
  const [connectSuccess, setConnectSuccess] = useState<string | null>(null);
  const [connectError, setConnectError] = useState<string | null>(null);
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  // Incoming Requests for this Mentor
  const currentMentorUsername = currentUser?.username || 'mentor_user';
  const incomingRequests = connectionRequests.filter(
    (r) => r.toUsername.toLowerCase() === currentMentorUsername.toLowerCase() && r.status === 'PENDING'
  );

  // Active Authorized Connected Patients
  const activeConnections = patientMentorConnections.filter(
    (c) => c.mentorUsername.toLowerCase() === currentMentorUsername.toLowerCase() && c.status === 'ACCEPTED'
  );

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setConnectSuccess(null);
    setConnectError(null);

    const res = sendConnectionRequest(connectUsername.trim(), 'MENTOR_LINK', 'Mentor / Companion');
    if (res.success) {
      setConnectSuccess(`Invitation sent to @${connectUsername.trim()}!`);
      setConnectUsername('');
    } else {
      setConnectError(res.error || 'Failed to send invitation.');
    }
  };

  const completedRemindersCount = reminders.filter((r) => r.completed).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Mentor Header Card */}
      <ScrollReveal>
        <div
          className="card card-hero"
          style={{
            padding: 'var(--space-8)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            border: '1px solid rgba(99, 102, 241, 0.35)'
          }}
        >
          <div>
            <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>
              🤝 Mentor Portal
            </span>
            <h1 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800, color: '#ffffff' }}>
              Welcome, {currentUser?.fullName || 'Family Mentor'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1rem * var(--font-scale))', marginTop: '6px' }}>
              Connected Guardian & Family Support Hub • {activeConnections.length} Connected Patient(s)
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-outline"
              onClick={() => setIsGuidanceOpen(true)}
              title="User Guidance Manual"
            >
              <BookOpen size={18} color="#38bdf8" />
              <span>Mentor Guide</span>
            </button>

            <button
              className="btn btn-primary"
              onClick={onNavigateToMessages}
              style={{ gap: '8px' }}
            >
              <MessageSquare size={18} />
              <span>Patient Messages</span>
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Incoming Connection Requests (If any) */}
      {incomingRequests.length > 0 && (
        <ScrollReveal>
          <div className="card" style={{ backgroundColor: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.3)', padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fbbf24', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} />
              Incoming Patient Connection Requests ({incomingRequests.length})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {incomingRequests.map((req) => (
                <div
                  key={req.id}
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-4) var(--space-5)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-3)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{req.fromUserName}</span>
                      <span className="badge badge-primary">@{req.fromUsername}</span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Role: Patient • Code: {req.connectionCode} • Requested {new Date(req.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => acceptConnectionRequest(req.id)}
                      style={{ fontSize: '0.85rem', padding: '6px 16px' }}
                    >
                      <CheckCircle2 size={16} />
                      <span>ACCEPT CONNECTION</span>
                    </button>
                    <button
                      className="btn btn-outline"
                      onClick={() => rejectConnectionRequest(req.id)}
                      style={{ fontSize: '0.85rem', padding: '6px 12px', color: 'var(--danger)' }}
                    >
                      <XCircle size={16} />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Main Content Grid: Authorized Patients & Connect Patient Action */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-8)', alignItems: 'start' }}>
        {/* Left Column: Authorized Connected Patients */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <ScrollReveal delay={100}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={20} color="var(--primary)" />
                My Connected Patients
              </h2>
              <span className="badge badge-success">
                <ShieldCheck size={14} /> Authorization Active
              </span>
            </div>
          </ScrollReveal>

          {activeConnections.length === 0 ? (
            <ScrollReveal delay={200}>
              <div className="card" style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Users size={36} style={{ margin: '0 auto var(--space-3) auto', opacity: 0.5 }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>No Authorized Patients Connected</h3>
                <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>
                  Use the &ldquo;Connect Patient&rdquo; panel on the right to send an invitation using the patient&apos;s unique username.
                </p>
              </div>
            </ScrollReveal>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {activeConnections.map((conn, idx) => (
                <ScrollReveal key={conn.id} delay={100 + idx * 100}>
                  <div
                    className="card"
                    style={{
                      padding: 'var(--space-6)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--space-4)',
                      border: '1px solid rgba(99, 102, 241, 0.3)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', fontWeight: 800 }}>{conn.patientName}</h3>
                          <span className="badge badge-primary">@{conn.patientUsername}</span>
                        </div>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                          Relationship: {conn.relationship}
                        </p>
                      </div>

                      <span className="badge badge-success">
                        <CheckCircle2 size={14} /> Active Link
                      </span>
                    </div>

                    {/* Patient Daily Stats Overview */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', backgroundColor: 'rgba(255,255,255,0.02)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Streak</span>
                        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#f59e0b' }}>
                          {elderlyProfile.streakDays} Days 🔥
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Routines</span>
                        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#38bdf8' }}>
                          {completedRemindersCount} / {reminders.length}
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Mind Stage</span>
                        <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#a855f7' }}>
                          {elderlyProfile.mindJourneyStage}
                        </div>
                      </div>
                    </div>

                    {/* Mind Journey Progress */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Mind Journey Progress</span>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{elderlyProfile.mindJourneyProgress}%</span>
                      </div>
                      <div className="projun-progress-track">
                        <div className="projun-progress-fill" style={{ width: `${elderlyProfile.mindJourneyProgress}%` }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                      <button className="btn btn-primary" onClick={onNavigateToReminders} style={{ flex: 1, fontSize: '0.88rem' }}>
                        <Calendar size={16} />
                        <span>Manage Care Routine</span>
                      </button>
                      <button className="btn btn-outline" onClick={onNavigateToMessages} style={{ flex: 1, fontSize: '0.88rem' }}>
                        <MessageSquare size={16} />
                        <span>Message Patient</span>
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Connect New Patient & Recent Activity Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Connect New Patient Form */}
          <ScrollReveal delay={150}>
            <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UserPlus size={18} color="#38bdf8" />
                Connect with a Patient
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 'var(--space-4)' }}>
                Enter the patient&apos;s unique PROJUN username to request authorized companion access.
              </p>

              {connectSuccess && (
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid var(--success)', color: '#6ee7b7', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: '0.88rem', marginBottom: 'var(--space-3)' }}>
                  {connectSuccess}
                </div>
              )}

              {connectError && (
                <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid var(--danger)', color: '#fca5a5', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: '0.88rem', marginBottom: 'var(--space-3)' }}>
                  {connectError}
                </div>
              )}

              <form onSubmit={handleSendInvite} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                    Patient&apos;s Unique Username *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontWeight: 700 }}>
                      @
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. senior_user"
                      value={connectUsername}
                      onChange={(e) => setConnectUsername(e.target.value)}
                      style={{ paddingLeft: '28px' }}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }}>
                  <Send size={16} />
                  <span>SEND CONNECTION INVITATION</span>
                </button>
              </form>
            </div>
          </ScrollReveal>

          {/* Recent Cognitive Activities Log */}
          <ScrollReveal delay={250}>
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-3)' }}>
                Recent Patient Activities
              </h3>
              {pastSessions.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  No completed cognitive workouts logged yet today.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {pastSessions.slice(0, 4).map((sess) => (
                    <div
                      key={sess.id}
                      style={{
                        padding: 'var(--space-3)',
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{sess.gameTitle}</span>
                        <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>
                          {sess.accuracy}% accuracy • +{sess.mindJourneyProgressAwarded} Mind Progress
                        </span>
                      </div>
                      <span className="badge badge-success">Completed</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceOpen}
        onClose={() => setIsGuidanceOpen(false)}
      />
    </div>
  );
};
