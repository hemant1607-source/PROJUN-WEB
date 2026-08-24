import {
  GameSessionResult,
  CaregiverAlert,
  StatisticalSummary,
  PersonalMilestone,
  AlertSeverity
} from '../types';
import { cloudDatabaseService } from './cloudDatabaseService';

class AnalyticsService {
  /**
   * Compute honest 7-day and 30-day rolling statistical moving averages (No Fake AI Claims)
   */
  public computeStatisticalSummary(sessions: GameSessionResult[]): StatisticalSummary {
    const now = Date.now();
    const MS_PER_DAY = 24 * 60 * 60 * 1000;

    const sevenDaysAgo = now - 7 * MS_PER_DAY;
    const thirtyDaysAgo = now - 30 * MS_PER_DAY;

    const s7 = sessions.filter((s) => new Date(s.timestamp).getTime() >= sevenDaysAgo);
    const s30 = sessions.filter((s) => new Date(s.timestamp).getTime() >= thirtyDaysAgo);

    // 7-day computations
    const s7AccAvg = s7.length > 0 ? Math.round(s7.reduce((a, b) => a + b.accuracy, 0) / s7.length) : 0;
    const s7LatencyAvg =
      s7.length > 0
        ? Math.round(s7.reduce((a, b) => a + (b.reactionTimeMs || b.durationSeconds * 1000), 0) / s7.length)
        : 0;
    const s7ErrorAvg = s7.length > 0 ? Number((s7.reduce((a, b) => a + b.mistakes, 0) / s7.length).toFixed(1)) : 0;

    // 30-day computations
    const s30AccAvg = s30.length > 0 ? Math.round(s30.reduce((a, b) => a + b.accuracy, 0) / s30.length) : s7AccAvg;
    const s30LatencyAvg =
      s30.length > 0
        ? Math.round(s30.reduce((a, b) => a + (b.reactionTimeMs || b.durationSeconds * 1000), 0) / s30.length)
        : s7LatencyAvg;
    const s30ErrorAvg = s30.length > 0 ? Number((s30.reduce((a, b) => a + b.mistakes, 0) / s30.length).toFixed(1)) : s7ErrorAvg;

    // Accuracy Trend Determination
    let accuracyTrend: 'up' | 'down' | 'stable' = 'stable';
    if (s7.length >= 2) {
      if (s7AccAvg > s30AccAvg + 5) accuracyTrend = 'up';
      else if (s7AccAvg < s30AccAvg - 5) accuracyTrend = 'down';
    }

    // Latency Trend Determination (Lower latency = improving)
    let latencyTrend: 'improving' | 'declining' | 'stable' = 'stable';
    if (s7.length >= 2 && s30LatencyAvg > 0) {
      if (s7LatencyAvg < s30LatencyAvg * 0.9) latencyTrend = 'improving';
      else if (s7LatencyAvg > s30LatencyAvg * 1.15) latencyTrend = 'declining';
    }

    // Inactivity calculation
    let inactivityHours = 0;
    let lastSessionDate: string | null = null;
    if (sessions.length > 0) {
      lastSessionDate = sessions[0].timestamp;
      const diffMs = now - new Date(sessions[0].timestamp).getTime();
      inactivityHours = Math.floor(diffMs / (1000 * 60 * 60));
    }

    return {
      rolling7Day: {
        averageAccuracy: s7AccAvg,
        averageReactionTimeMs: s7LatencyAvg,
        averageErrorCount: s7ErrorAvg,
        sessionsCount: s7.length,
        accuracyTrend,
        latencyTrend
      },
      rolling30Day: {
        averageAccuracy: s30AccAvg,
        averageReactionTimeMs: s30LatencyAvg,
        averageErrorCount: s30ErrorAvg,
        sessionsCount: s30.length
      },
      inactivityHours,
      lastSessionDate
    };
  }

  /**
   * Automated Rule-Based Alert Evaluation Engine
   * Generates CaregiverAlerts strictly from verifiable mathematical thresholds.
   */
  public evaluateAlertRules(
    patientId: string,
    patientName: string,
    caregiverId: string,
    currentSession: GameSessionResult,
    pastSessions: GameSessionResult[]
  ): CaregiverAlert[] {
    const generatedAlerts: CaregiverAlert[] = [];
    const stats = this.computeStatisticalSummary(pastSessions);

    // Rule 1: Sudden Decline - Current session accuracy drops >35% below 30-day moving average
    if (stats.rolling30Day.sessionsCount >= 3 && stats.rolling30Day.averageAccuracy > 0) {
      const dropThreshold = stats.rolling30Day.averageAccuracy * 0.65; // >35% drop
      if (currentSession.accuracy < dropThreshold) {
        const dropPercent = Math.round(
          ((stats.rolling30Day.averageAccuracy - currentSession.accuracy) / stats.rolling30Day.averageAccuracy) * 100
        );

        const alert: CaregiverAlert = {
          id: `alt_sudden_${Date.now()}`,
          caregiverId,
          patientId,
          patientName,
          alertType: 'SUDDEN_DECLINE',
          severity: 'HIGH',
          title: 'Sudden Performance Variation Detected',
          message: `${patientName}'s accuracy in ${currentSession.gameTitle} (${currentSession.accuracy}%) dropped ${dropPercent}% below the 30-day baseline average (${stats.rolling30Day.averageAccuracy}%).`,
          contextualMetrics: {
            accuracyDropPercent: dropPercent,
            recentAccuracy: currentSession.accuracy,
            movingAvgAccuracy: stats.rolling30Day.averageAccuracy
          },
          isRead: false,
          createdAt: new Date().toISOString()
        };
        generatedAlerts.push(alert);
        cloudDatabaseService.saveCaregiverAlert(alert);
      }
    }

    // Rule 2: Sustained Decline - 5 consecutive sessions showing an increase in average reaction time >25%
    if (pastSessions.length >= 5) {
      const last5 = [currentSession, ...pastSessions.slice(0, 4)];
      const last5LatencyAvg =
        last5.reduce((a, b) => a + (b.reactionTimeMs || b.durationSeconds * 1000), 0) / 5;

      if (stats.rolling30Day.averageReactionTimeMs > 0) {
        const increaseRatio =
          (last5LatencyAvg - stats.rolling30Day.averageReactionTimeMs) / stats.rolling30Day.averageReactionTimeMs;
        if (increaseRatio > 0.25) {
          const increasePercent = Math.round(increaseRatio * 100);
          const alert: CaregiverAlert = {
            id: `alt_latency_${Date.now()}`,
            caregiverId,
            patientId,
            patientName,
            alertType: 'SUSTAINED_DECLINE',
            severity: 'MEDIUM',
            title: 'Sustained Response Latency Increase',
            message: `Over the last 5 activities, ${patientName}'s average reaction time (${Math.round(
              last5LatencyAvg
            )} ms) increased by ${increasePercent}% compared to historical baseline.`,
            contextualMetrics: {
              reactionTimeIncreasePercent: increasePercent,
              recentReactionTimeMs: Math.round(last5LatencyAvg),
              movingAvgReactionTimeMs: stats.rolling30Day.averageReactionTimeMs
            },
            isRead: false,
            createdAt: new Date().toISOString()
          };
          generatedAlerts.push(alert);
          cloudDatabaseService.saveCaregiverAlert(alert);
        }
      }
    }

    return generatedAlerts;
  }

  /**
   * Check Inactivity Rule (No logged session for >72 hours)
   */
  public checkInactivityAlert(
    patientId: string,
    patientName: string,
    caregiverId: string,
    pastSessions: GameSessionResult[]
  ): CaregiverAlert | null {
    if (pastSessions.length === 0) return null;
    const now = Date.now();
    const lastSession = new Date(pastSessions[0].timestamp).getTime();
    const diffHours = (now - lastSession) / (1000 * 60 * 60);

    if (diffHours >= 72) {
      const hoursCount = Math.floor(diffHours);
      const alert: CaregiverAlert = {
        id: `alt_inact_${Date.now()}`,
        caregiverId,
        patientId,
        patientName,
        alertType: 'INACTIVITY',
        severity: 'MEDIUM',
        title: 'Routine Inactivity Notice',
        message: `${patientName} has not completed any cognitive activities in ${hoursCount} hours (3+ days). A gentle check-in or friendly reminder is recommended.`,
        contextualMetrics: {
          hoursInactive: hoursCount
        },
        isRead: false,
        createdAt: new Date().toISOString()
      };
      cloudDatabaseService.saveCaregiverAlert(alert);
      return alert;
    }
    return null;
  }

  /**
   * Personal Progress Milestone Engine
   * Non-competitive positive reinforcement replacing anxiety-inducing public leaderboards.
   */
  public evaluatePersonalMilestones(
    userId: string,
    streakDays: number,
    pastSessions: GameSessionResult[]
  ): PersonalMilestone[] {
    const milestones: PersonalMilestone[] = [];

    // Milestone 1: Daily Streak
    if (streakDays >= 3) {
      milestones.push({
        id: `ms_streak_${userId}`,
        userId,
        type: 'STREAK',
        title: `${streakDays}-Day Activity Streak`,
        description: 'Consistent daily engagement in memory and recall exercises.',
        icon: '🔥',
        metricValue: `${streakDays} Days`,
        achievedAt: new Date().toISOString()
      });
    }

    // Milestone 2: Accuracy Mastery
    const highAccuracyCount = pastSessions.filter((s) => s.accuracy >= 90).length;
    if (highAccuracyCount >= 3) {
      milestones.push({
        id: `ms_acc_${userId}`,
        userId,
        type: 'ACCURACY_MASTERY',
        title: 'High Precision Recall Master',
        description: `Achieved 90%+ accuracy in ${highAccuracyCount} completed activities.`,
        icon: '🎯',
        metricValue: `${highAccuracyCount} Sessions`,
        achievedAt: new Date().toISOString()
      });
    }

    // Milestone 3: Domain Explorer
    const uniqueDomains = new Set(pastSessions.map((s) => s.domain));
    if (uniqueDomains.size >= 4) {
      milestones.push({
        id: `ms_exp_${userId}`,
        userId,
        type: 'DOMAIN_EXPLORER',
        title: 'Multi-Domain Explorer',
        description: `Actively exercised across ${uniqueDomains.size} different cognitive domains (Memory, Attention, Logic, Speed).`,
        icon: '🧭',
        metricValue: `${uniqueDomains.size} Domains`,
        achievedAt: new Date().toISOString()
      });
    }

    // Milestone 4: Total Sessions Milestone
    if (pastSessions.length >= 10) {
      milestones.push({
        id: `ms_ten_${userId}`,
        userId,
        type: 'CONSISTENCY',
        title: 'Dedicated Mind Journey Practitioner',
        description: `Completed over ${pastSessions.length} tailored cognitive agility sessions.`,
        icon: '🌟',
        metricValue: `${pastSessions.length} Total`,
        achievedAt: new Date().toISOString()
      });
    }

    return milestones;
  }
}

export const analyticsService = new AnalyticsService();
