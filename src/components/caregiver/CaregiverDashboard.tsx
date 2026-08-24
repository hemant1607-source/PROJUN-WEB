import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { rankingService } from '../../services/rankingService';
import { RankBadge } from '../common/RankBadge';
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Heart,
  TrendingUp,
  TrendingDown,
  Minus,
  MessageSquare,
  Calendar,
  Sparkles,
  UserPlus,
  Send,
  ShieldCheck,
  Flame,
  ArrowRight,
  BookOpen,
  Bell,
  Check,
  AlertTriangle,
  Award,
  BarChart3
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
    pastSessions,
    domainScores,
    rankHistory,
    mentorAlerts,
    markAlertAsRead
  } = useAppData();

  const [connectUsername, setConnectUsername] = useState('');
  const [connectSuccess, setConnectSuccess] = useState<string | null>(null);
  const [connectError, setConnectError] = useState<string | null>(null);
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'patients' | 'alerts' | 'analytics'>('patients');

  const currentMentorUsername = currentUser?.username || 'mentor_user';
  const incomingRequests = connectionRequests.filter(
    (r) => r.toUsername.toLowerCase() === currentMentorUsername.toLowerCase() && r.status === 'PENDING'
  );

  const activeConnections = patientMentorConnections.filter(
    (c) => c.mentorUsername.toLowerCase() === currentMentorUsername.toLowerCase() && c.status === 'ACCEPTED'
  );

  const unreadAlerts = mentorAlerts.filter((a) => !a.read);

  const currentRankId = elderlyProfile.currentRank || 'BEGINNER_1';
  const rankDef = rankingService.getRankDef(currentRankId);

  // Compute real stats from actual played sessions
  const avgAccuracy =
    pastSessions.length > 0
      ? Math.round(pastSessions.reduce((acc, s) => acc + s.accuracy, 0) / pastSessions.length)
      : 0;
  const avgResponseTime =
    pastSessions.length > 0
      ? Math.round(pastSessions.reduce((acc, s) => acc + s.durationSeconds, 0) / pastSessions.length)
      : 0;
  const lastGame = pastSessions.length > 0 ? pastSessions[0].gameTitle : 'No activities completed yet';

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
              Connected Guardian & Companion Hub • {activeConnections.length} Connected Patient(s)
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

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '8px' }}>
        <button
          className={`btn ${selectedTab === 'patients' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setSelectedTab('patients')}
          style={{ gap: '8px', padding: '8px 18px' }}
        >
          <Users size={18} />
          <span>Patients ({activeConnections.length})</span>
        </button>

        <button
          className={`btn ${selectedTab === 'alerts' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setSelectedTab('alerts')}
          style={{ gap: '8px', padding: '8px 18px', position: 'relative' }}
        >
          <Bell size={18} />
          <span>Alerts</span>
          {unreadAlerts.length > 0 && (
            <span
              style={{
                backgroundColor: '#ef4444',
                color: '#ffffff',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '1px 6px',
                marginLeft: '4px'
              }}
            >
              {unreadAlerts.length}
            </span>
          )}
        </button>

        <button
          className={`btn ${selectedTab === 'analytics' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setSelectedTab('analytics')}
          style={{ gap: '8px', padding: '8px 18px' }}
        >
          <BarChart3 size={18} />
          <span>Rank & Activity Analytics</span>
        </button>
      </div>

      {/* Tab 1: Patients Overview */}
      {selectedTab === 'patients' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 'var(--space-8)', alignItems: 'start' }}>
          {/* Left Column: Authorized Connected Patients */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <ScrollReveal delay={100}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={20} color="var(--primary)" />
                  Assigned Patients
                </h2>
                <span className="badge badge-success">
                  <ShieldCheck size={14} /> Authorization Active
                </span>
              </div>
            </ScrollReveal>

            {activeConnections.length === 0 ? (
              <div className="card" style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>
                <Users size={36} style={{ margin: '0 auto var(--space-3) auto', opacity: 0.5 }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>No Patients Linked Yet</h3>
                <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>
                  Use the connection panel on the right to send an invite to your loved one&apos;s username.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {activeConnections.map((conn) => (
                  <div
                    key={conn.id}
                    className="card"
                    style={{
                      padding: 'var(--space-6)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--space-5)',
                      border: `1.5px solid ${rankDef.accentColor}`,
                      boxShadow: `0 8px 24px ${rankDef.glowColor}`
                    }}
                  >
                    {/* Patient Header with Rank Badge */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <RankBadge rank={currentRankId} size="md" showLevel={true} animate={false} />
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{conn.patientName}</h3>
                            <span className="badge badge-primary">@{conn.patientUsername}</span>
                          </div>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                            {conn.relationship} • Current Rank: <strong style={{ color: rankDef.accentColor }}>{rankDef.title}</strong>
                          </p>
                        </div>
                      </div>

                      {/* Visual Status Indicator */}
                      {elderlyProfile.performanceTrend === 'improving' ? (
                        <span className="badge badge-success" style={{ gap: '4px' }}>
                          🟢 Improving
                        </span>
                      ) : elderlyProfile.performanceTrend === 'needs-practice' ? (
                        <span className="badge badge-warning" style={{ gap: '4px' }}>
                          🔴 Needs Attention
                        </span>
                      ) : (
                        <span className="badge badge-cyan" style={{ gap: '4px' }}>
                          🟡 Stable
                        </span>
                      )}
                    </div>

                    {/* Patient Metrics Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', backgroundColor: 'rgba(255,255,255,0.02)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Score</span>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
                          {elderlyProfile.rankScore || 38}/100
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Avg Accuracy</span>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#34d399' }}>
                          {avgAccuracy}%
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Avg Time</span>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#38bdf8' }}>
                          {avgResponseTime}s
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Workouts</span>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#f59e0b' }}>
                          {pastSessions.length}
                        </div>
                      </div>
                    </div>

                    {/* Last Game Played */}
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Last Activity: <strong style={{ color: '#ffffff' }}>{lastGame}</strong>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                      <button className="btn btn-primary" onClick={onNavigateToReminders} style={{ flex: 1, fontSize: '0.85rem' }}>
                        <Calendar size={15} />
                        <span>Manage Routine</span>
                      </button>
                      <button className="btn btn-outline" onClick={onNavigateToMessages} style={{ flex: 1, fontSize: '0.85rem' }}>
                        <MessageSquare size={15} />
                        <span>Send Message</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Connect Patient Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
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
          </div>
        </div>
      )}

      {/* Tab 2: Mentor Alerts Center */}
      {selectedTab === 'alerts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: '800px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={20} color="var(--primary)" />
            Mentor Trend & Rank Alerts
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Multi-session rolling trend notifications regarding patient milestones and performance changes.
          </p>

          {mentorAlerts.length === 0 ? (
            <div className="card" style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>
              No alerts currently recorded.
            </div>
          ) : (
            mentorAlerts.map((alert) => {
              const isAlertRead = alert.isRead || alert.read;
              const alertType = alert.alertType || alert.type;
              return (
                <div
                  key={alert.id}
                  className="card"
                  style={{
                    padding: 'var(--space-5)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--space-4)',
                    borderLeft: `4px solid ${
                      alertType === 'RANK_DROP' || alertType === 'PERFORMANCE_DECLINE' || alertType === 'SUDDEN_DECLINE'
                        ? '#f59e0b'
                        : '#34d399'
                    }`,
                    backgroundColor: isAlertRead ? 'rgba(15, 23, 42, 0.6)' : 'rgba(30, 41, 59, 0.85)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff' }}>
                        {alert.title}
                      </span>
                      {!isAlertRead && (
                        <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>
                          New
                        </span>
                      )}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      {alert.message}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                      {new Date(alert.createdAt).toLocaleString()}
                    </span>
                  </div>

                  {!isAlertRead && (
                    <button
                      className="btn btn-outline"
                      onClick={() => markAlertAsRead(alert.id)}
                      style={{ fontSize: '0.8rem', padding: '6px 12px', whiteSpace: 'nowrap' }}
                    >
                      <Check size={14} />
                      <span>Mark Read</span>
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 3: Detailed Rank History & Cognitive Analytics */}
      {selectedTab === 'analytics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '900px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={20} color="var(--primary)" />
            Patient Progression & Rank History
          </h2>

          {/* Rank History Timeline */}
          <div className="card" style={{ padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 'var(--space-4)' }}>
              18-Level Rank Progression Timeline
            </h3>

            {rankHistory.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No rank transitions recorded yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {rankHistory.map((item) => {
                  const prevDef = rankingService.getRankDef(item.previousRank);
                  const newDef = rankingService.getRankDef(item.newRank);

                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: '12px 16px',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <RankBadge rank={item.newRank} size="sm" showLevel={true} animate={false} />
                        <div>
                          <span style={{ fontWeight: 800, color: '#ffffff' }}>
                            {prevDef.title} → {newDef.title}
                          </span>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                            {item.reason}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Cognitive Strengths vs Areas to Practice */}
          <div className="card" style={{ padding: 'var(--space-6)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 'var(--space-4)' }}>
              Cognitive Strengths & Practice Areas
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
              {domainScores.map((ds) => (
                <div
                  key={ds.domain}
                  style={{
                    padding: '12px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{ds.name}</span>
                    <strong style={{ color: ds.currentScore >= 80 ? '#34d399' : '#38bdf8' }}>
                      {ds.currentScore}%
                    </strong>
                  </div>
                  <div className="projun-progress-track" style={{ height: '8px' }}>
                    <div className="projun-progress-fill" style={{ width: `${ds.currentScore}%` }} />
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '6px', display: 'block' }}>
                    {ds.activitiesCompleted} sessions completed
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceOpen}
        onClose={() => setIsGuidanceOpen(false)}
      />
    </div>
  );
};
