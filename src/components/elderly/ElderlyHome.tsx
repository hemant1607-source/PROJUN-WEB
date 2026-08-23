import React, { useState } from 'react';
import { GameType } from '../../types';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from '../../context/I18nContext';
import { rankingService } from '../../services/rankingService';
import { RankBadge } from '../common/RankBadge';
import { RankCelebrationModal } from '../common/RankCelebrationModal';
import { DailyActivityHero } from './DailyActivityHero';
import { MoodCheckin } from './MoodCheckin';
import { ReminderWidget } from './ReminderWidget';
import { ConnectedPeopleModal } from './ConnectedPeopleModal';
import {
  Sparkles,
  Mic,
  ShieldAlert,
  Calendar,
  Image,
  Music,
  Gamepad2,
  Heart,
  Users,
  Flame,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Minus,
  MessageSquare,
  BookOpen,
  Award
} from 'lucide-react';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { ScrollReveal } from '../common/ScrollReveal';

interface ElderlyHomeProps {
  onStartGame: (gameType: GameType) => void;
  onOpenAddReminder: () => void;
  onViewAllReminders: () => void;
  onOpenMemories: () => void;
  onOpenMusic: () => void;
  onOpenVoiceAssistant: () => void;
  onOpenSOS: () => void;
}

export const ElderlyHome: React.FC<ElderlyHomeProps> = ({
  onStartGame,
  onOpenAddReminder,
  onViewAllReminders,
  onOpenMemories,
  onOpenMusic,
  onOpenVoiceAssistant,
  onOpenSOS
}) => {
  const { currentUser } = useAuth();
  const {
    elderlyProfile,
    messages,
    pastSessions,
    patientMentorConnections,
    newCelebrationRank,
    setNewCelebrationRank
  } = useAppData();
  const { t } = useTranslation();

  const [isConnectedPeopleOpen, setIsConnectedPeopleOpen] = useState(false);
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  const activeMentors = patientMentorConnections.filter((c) => c.status === 'ACCEPTED');
  const familyMessage = messages.find((m) => m.recipientId === currentUser?.id || m.recipientName === elderlyProfile.name);

  const currentRankId = elderlyProfile.currentRank || 'ALPHA_2';
  const rankDef = rankingService.getRankDef(currentRankId);
  const nextRankObj = rankingService.evaluatePatientRank(currentRankId, pastSessions).nextRankDef;

  return (
    <div style={{ width: '100%', maxWidth: '1240px', margin: '0 auto', padding: 'var(--space-8) var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {/* Top Good Morning Header */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '0.8rem', fontWeight: 700 }}>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
              <span className="badge badge-warning" style={{ fontSize: '0.75rem' }}>
                🔥 {elderlyProfile.streakDays} Day Streak
              </span>
              <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                ✨ {rankDef.title}
              </span>
            </div>

            <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
              Good Morning, {currentUser?.preferredName || currentUser?.fullName || elderlyProfile.preferredName} 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.02rem * var(--font-scale))', marginTop: '4px' }}>
              Welcome back to your daily brain exercises • {pastSessions.length} activities completed
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <button
              className="btn btn-outline"
              onClick={() => setIsGuidanceOpen(true)}
              title="User Guidance Manual"
            >
              <BookOpen size={17} color="#38bdf8" />
              <span>Guide</span>
            </button>

            <button
              className="btn btn-outline"
              onClick={onOpenVoiceAssistant}
              title="Voice Assistant"
            >
              <Mic size={17} color="var(--primary)" />
              <span>Voice Assistant</span>
            </button>

            <button
              className="btn btn-danger"
              onClick={onOpenSOS}
              title="Emergency SOS Call"
            >
              <ShieldAlert size={17} />
              <span>Emergency SOS</span>
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Prominent Current Rank & Progress Card */}
      <ScrollReveal delay={100}>
        <div
          className="card"
          style={{
            padding: 'var(--space-6) var(--space-8)',
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
            border: `2px solid ${rankDef.accentColor}`,
            boxShadow: `0 8px 28px ${rankDef.glowColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-6)'
          }}
        >
          {/* Badge & Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
            <RankBadge rank={currentRankId} size="lg" showLevel={true} animate={true} />
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                {t('current_rank', 'Current Rank')}
              </div>
              <h2 style={{ fontSize: 'calc(2rem * var(--font-scale))', fontWeight: 900, color: '#ffffff', margin: '2px 0 6px 0' }}>
                {rankDef.title}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 600 }}>
                {pastSessions.length === 0 ? (
                  <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={16} />
                    <span>Play your first game to start your journey! 🌸</span>
                  </span>
                ) : elderlyProfile.performanceTrend === 'improving' ? (
                  <span style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <TrendingUp size={16} />
                    {t('trend_improving', 'Your performance is improving ↑')}
                  </span>
                ) : elderlyProfile.performanceTrend === 'needs-practice' ? (
                  <span style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Minus size={16} />
                    {t('trend_needs_practice', "Let's practice a little more today 🌸")}
                  </span>
                ) : (
                  <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Minus size={16} />
                    {t('trend_stable', 'Your performance is steady ↔')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Rank Progress Bar */}
          <div style={{ flex: 1, minWidth: '280px', maxWidth: '440px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.9rem', color: '#e2e8f0', fontWeight: 700 }}>
                {nextRankObj ? `${elderlyProfile.rankProgress || 0}% toward ${nextRankObj.title}` : 'Peak Rank Achieved 👑'}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Performance Score: {elderlyProfile.rankScore || 0}/100
              </span>
            </div>
            <div className="projun-progress-track" style={{ height: '14px', borderRadius: '9999px' }}>
              <div
                className="projun-progress-fill"
                style={{
                  width: `${elderlyProfile.rankProgress || 0}%`,
                  background: `linear-gradient(90deg, ${rankDef.badgeColor} 0%, ${rankDef.accentColor} 100%)`
                }}
              />
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '6px' }}>
              {pastSessions.length === 0 ? 'Complete games to raise your score and unlock higher ranks!' : rankDef.elderlyEncouragement}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* 2-Column Responsive Dashboard */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 'var(--space-8)', alignItems: 'start' }}>
        {/* Left Column: Today's Mind Journey & Mood */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <ScrollReveal delay={150}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-3)' }}>
                🎯 Today&apos;s Recommended Game
              </h2>
              <DailyActivityHero onStartGame={onStartGame} />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-3)' }}>
                🌤️ Daily Mood Check-In
              </h2>
              <MoodCheckin />
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Connected Mentor, Routines, and Memories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Connected Mentor Card */}
          <ScrollReveal delay={150}>
            <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Heart size={18} color="#38bdf8" />
                  Your Support Mentor
                </h3>
                <button
                  className="btn btn-ghost"
                  onClick={() => setIsConnectedPeopleOpen(true)}
                  style={{ fontSize: '0.8rem', padding: '4px 8px', color: '#38bdf8' }}
                >
                  <Users size={14} /> Manage
                </button>
              </div>

              {activeMentors.length === 0 ? (
                <div style={{ padding: 'var(--space-3)', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>
                    No mentor linked yet. Link with a family member or caregiver for companionship and routine support.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setIsConnectedPeopleOpen(true)}
                    style={{ fontSize: '0.82rem', padding: '6px 14px' }}
                  >
                    Link Mentor
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{activeMentors[0].mentorName}</span>
                      <span className="badge badge-cyan">@{activeMentors[0].mentorUsername}</span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {activeMentors[0].relationship} • <span style={{ color: '#34d399' }}>● Active Online</span>
                    </p>
                  </div>
                  <button className="btn btn-outline" onClick={() => setIsConnectedPeopleOpen(true)} style={{ fontSize: '0.82rem', padding: '6px 12px' }}>
                    <MessageSquare size={14} /> Message
                  </button>
                </div>
              )}

              {familyMessage && (
                <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--primary)' }}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Recent note from mentor:</span>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px', fontStyle: 'italic' }}>
                    &ldquo;{familyMessage.content}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Daily Routine Checklist */}
          <ScrollReveal delay={200}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-3)' }}>
                📅 Daily Routine Checklist
              </h2>
              <ReminderWidget onOpenAddModal={onOpenAddReminder} onViewAll={onViewAllReminders} />
            </div>
          </ScrollReveal>

          {/* Memories & Music Quick Action Cards */}
          <ScrollReveal delay={250}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div
                className="card card-interactive"
                onClick={onOpenMemories}
                style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', border: '1px solid rgba(139, 92, 246, 0.3)' }}
              >
                <span style={{ fontSize: '2.4rem' }}>📸</span>
                <h3 style={{ fontSize: 'calc(1.05rem * var(--font-scale))', fontWeight: 800, color: '#c084fc' }}>Photo Journal</h3>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Loved-one reminiscence album.</p>
              </div>

              <div
                className="card card-interactive"
                onClick={onOpenMusic}
                style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', border: '1px solid rgba(56, 189, 248, 0.3)' }}
              >
                <span style={{ fontSize: '2.4rem' }}>🎵</span>
                <h3 style={{ fontSize: 'calc(1.05rem * var(--font-scale))', fontWeight: 800, color: '#38bdf8' }}>Ambient Raags</h3>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Calming sitar sound therapy.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Rank Celebration Dialog */}
      {newCelebrationRank && (
        <RankCelebrationModal
          rank={newCelebrationRank}
          onClose={() => setNewCelebrationRank(null)}
        />
      )}

      {/* Connected People Modal */}
      <ConnectedPeopleModal
        isOpen={isConnectedPeopleOpen}
        onClose={() => setIsConnectedPeopleOpen(false)}
      />

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceOpen}
        onClose={() => setIsGuidanceOpen(false)}
      />
    </div>
  );
};
