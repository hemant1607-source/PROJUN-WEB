import { PatientRank, RankTier, GameSessionResult, TrendStatus, DifficultyLevel } from '../types';

export interface RankDefinition {
  id: PatientRank;
  tier: RankTier;
  tierName: string;
  level: number; // 1, 2, 3
  title: string; // e.g. "Beginner 1", "The Perfection 3"
  scoreThreshold: number; // minimum overall score to attain
  badgeColor: string;
  accentColor: string;
  glowColor: string;
  description: string;
  elderlyEncouragement: string;
}

export const RANK_TIERS_CONFIG: Record<RankTier, { name: string; color: string; order: number }> = {
  BEGINNER: { name: 'Beginner', color: '#94a3b8', order: 1 },
  ALPHA: { name: 'Alpha', color: '#38bdf8', order: 2 },
  BETA: { name: 'Beta', color: '#34d399', order: 3 },
  GAMMA: { name: 'Gamma', color: '#a78bfa', order: 4 },
  MASTER: { name: 'Master', color: '#f59e0b', order: 5 },
  PERFECTION: { name: 'The Perfection', color: '#f43f5e', order: 6 }
};

export const ALL_18_RANKS: RankDefinition[] = [
  // Tier 1: Beginner
  {
    id: 'BEGINNER_1',
    tier: 'BEGINNER',
    tierName: 'Beginner',
    level: 1,
    title: 'Beginner 1',
    scoreThreshold: 0,
    badgeColor: '#64748b',
    accentColor: '#94a3b8',
    glowColor: 'rgba(148, 163, 184, 0.35)',
    description: 'First steps in daily cognitive exploration and memory enjoyment.',
    elderlyEncouragement: 'Welcome! Every small activity keeps your mind fresh and joyful.'
  },
  {
    id: 'BEGINNER_2',
    tier: 'BEGINNER',
    tierName: 'Beginner',
    level: 2,
    title: 'Beginner 2',
    scoreThreshold: 12,
    badgeColor: '#475569',
    accentColor: '#cbd5e1',
    glowColor: 'rgba(203, 213, 225, 0.4)',
    description: 'Building comfortable familiarity with visual puzzles and numbers.',
    elderlyEncouragement: 'Wonderful start! You are discovering new patterns every day.'
  },
  {
    id: 'BEGINNER_3',
    tier: 'BEGINNER',
    tierName: 'Beginner',
    level: 3,
    title: 'Beginner 3',
    scoreThreshold: 20,
    badgeColor: '#334155',
    accentColor: '#e2e8f0',
    glowColor: 'rgba(226, 232, 240, 0.45)',
    description: 'Steady rhythm established with daily routine and attention tasks.',
    elderlyEncouragement: 'You are doing great! Your attention and focus are shining.'
  },

  // Tier 2: Alpha
  {
    id: 'ALPHA_1',
    tier: 'ALPHA',
    tierName: 'Alpha',
    level: 1,
    title: 'Alpha 1',
    scoreThreshold: 28,
    badgeColor: '#0284c7',
    accentColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    description: 'Active engagement with memory pairs and sequence recall.',
    elderlyEncouragement: 'Brilliant progress! You have entered the Alpha stage.'
  },
  {
    id: 'ALPHA_2',
    tier: 'ALPHA',
    tierName: 'Alpha',
    level: 2,
    title: 'Alpha 2',
    scoreThreshold: 35,
    badgeColor: '#0369a1',
    accentColor: '#7dd3fc',
    glowColor: 'rgba(125, 211, 252, 0.5)',
    description: 'Consistent response accuracy across garden math and visual puzzles.',
    elderlyEncouragement: 'Your memory and recall are growing smoother with each game.'
  },
  {
    id: 'ALPHA_3',
    tier: 'ALPHA',
    tierName: 'Alpha',
    level: 3,
    title: 'Alpha 3',
    scoreThreshold: 42,
    badgeColor: '#075985',
    accentColor: '#bae6fd',
    glowColor: 'rgba(186, 230, 253, 0.55)',
    description: 'Smooth precision and high focus across multi-domain activities.',
    elderlyEncouragement: 'Splendid! You are mastering the Alpha level with ease.'
  },

  // Tier 3: Beta
  {
    id: 'BETA_1',
    tier: 'BETA',
    tierName: 'Beta',
    level: 1,
    title: 'Beta 1',
    scoreThreshold: 48,
    badgeColor: '#059669',
    accentColor: '#34d399',
    glowColor: 'rgba(52, 211, 153, 0.45)',
    description: 'Enhanced working memory retention and rapid category sorting.',
    elderlyEncouragement: 'Outstanding! Beta stage brings calm clarity and strength.'
  },
  {
    id: 'BETA_2',
    tier: 'BETA',
    tierName: 'Beta',
    level: 2,
    title: 'Beta 2',
    scoreThreshold: 54,
    badgeColor: '#047857',
    accentColor: '#6ee7b7',
    glowColor: 'rgba(110, 231, 183, 0.5)',
    description: 'Fluid pattern reasoning with low mistake rates in daily tasks.',
    elderlyEncouragement: 'Keep going! Your daily practice is keeping your thinking sharp.'
  },
  {
    id: 'BETA_3',
    tier: 'BETA',
    tierName: 'Beta',
    level: 3,
    title: 'Beta 3',
    scoreThreshold: 60,
    badgeColor: '#065f46',
    accentColor: '#a7f3d0',
    glowColor: 'rgba(167, 243, 208, 0.55)',
    description: 'Strong cognitive resilience and excellent problem-solving rhythm.',
    elderlyEncouragement: 'Impressive accuracy! You are near the Gamma milestone.'
  },

  // Tier 4: Gamma
  {
    id: 'GAMMA_1',
    tier: 'GAMMA',
    tierName: 'Gamma',
    level: 1,
    title: 'Gamma 1',
    scoreThreshold: 66,
    badgeColor: '#7c3aed',
    accentColor: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.5)',
    description: 'Advanced executive planning and effortless daily routine sequencing.',
    elderlyEncouragement: 'Incredible dedication! You have achieved the prestigious Gamma rank.'
  },
  {
    id: 'GAMMA_2',
    tier: 'GAMMA',
    tierName: 'Gamma',
    level: 2,
    title: 'Gamma 2',
    scoreThreshold: 72,
    badgeColor: '#6d28d9',
    accentColor: '#c4b5fd',
    glowColor: 'rgba(196, 181, 253, 0.55)',
    description: 'Deep cognitive stamina with exceptional multi-session consistency.',
    elderlyEncouragement: 'Your focus and calmness are truly wonderful to see.'
  },
  {
    id: 'GAMMA_3',
    tier: 'GAMMA',
    tierName: 'Gamma',
    level: 3,
    title: 'Gamma 3',
    scoreThreshold: 78,
    badgeColor: '#5b21b6',
    accentColor: '#ddd6fe',
    glowColor: 'rgba(221, 214, 254, 0.6)',
    description: 'Mastery over memory, speed, and executive association games.',
    elderlyEncouragement: 'Exemplary work! Master tier is just around the corner.'
  },

  // Tier 5: Master
  {
    id: 'MASTER_1',
    tier: 'MASTER',
    tierName: 'Master',
    level: 1,
    title: 'Master 1',
    scoreThreshold: 83,
    badgeColor: '#d97706',
    accentColor: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.55)',
    description: 'High-level cognitive precision, minimal errors, and sharp recall.',
    elderlyEncouragement: 'Masterful! Your cognitive dexterity is truly inspiring.'
  },
  {
    id: 'MASTER_2',
    tier: 'MASTER',
    tierName: 'Master',
    level: 2,
    title: 'Master 2',
    scoreThreshold: 88,
    badgeColor: '#b45309',
    accentColor: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.6)',
    description: 'Superior accuracy with rapid cognitive flexibility in complex games.',
    elderlyEncouragement: 'Extraordinary skill! You navigate every challenge effortlessly.'
  },
  {
    id: 'MASTER_3',
    tier: 'MASTER',
    tierName: 'Master',
    level: 3,
    title: 'Master 3',
    scoreThreshold: 92,
    badgeColor: '#92400e',
    accentColor: '#fde68a',
    glowColor: 'rgba(253, 230, 138, 0.65)',
    description: 'Peak cognitive endurance across all 6 brain health domains.',
    elderlyEncouragement: 'Sensational! You are one step away from The Perfection.'
  },

  // Tier 6: The Perfection
  {
    id: 'PERFECTION_1',
    tier: 'PERFECTION',
    tierName: 'The Perfection',
    level: 1,
    title: 'The Perfection 1',
    scoreThreshold: 95,
    badgeColor: '#e11d48',
    accentColor: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.65)',
    description: 'Flawless execution, supreme memory retention, and instant recall.',
    elderlyEncouragement: 'Crown of Achievement! You have reached The Perfection.'
  },
  {
    id: 'PERFECTION_2',
    tier: 'PERFECTION',
    tierName: 'The Perfection',
    level: 2,
    title: 'The Perfection 2',
    scoreThreshold: 97,
    badgeColor: '#be123c',
    accentColor: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.7)',
    description: 'Unrivaled cognitive equilibrium and pristine mental clarity.',
    elderlyEncouragement: 'Pure Perfection! Your mental clarity is in full bloom.'
  },
  {
    id: 'PERFECTION_3',
    tier: 'PERFECTION',
    tierName: 'The Perfection',
    level: 3,
    title: 'The Perfection 3',
    scoreThreshold: 99,
    badgeColor: '#9f1239',
    accentColor: '#fda4af',
    glowColor: 'rgba(253, 164, 175, 0.8)',
    description: 'The pinnacle of lifelong cognitive vitality, focus, and memory harmony.',
    elderlyEncouragement: 'The Ultimate Milestone! You embody lifelong mental harmony.'
  }
];

// --- Centrally Configurable Ranking Weights ---
export interface RankingWeightsConfig {
  accuracy: number;     // e.g. 0.35 (35%)
  responseTime: number; // e.g. 0.20 (20%)
  consistency: number;  // e.g. 0.20 (20%)
  difficulty: number;   // e.g. 0.15 (15%)
  completion: number;   // e.g. 0.10 (10%)
}

export const DEFAULT_RANKING_WEIGHTS: RankingWeightsConfig = {
  accuracy: 0.35,
  responseTime: 0.20,
  consistency: 0.20,
  difficulty: 0.15,
  completion: 0.10
};

export interface RankEvaluationResult {
  currentRank: PatientRank;
  previousRank: PatientRank;
  rankDef: RankDefinition;
  nextRankDef: RankDefinition | null;
  overallScore: number; // 0 - 100
  rankProgress: number; // 0 - 100%
  isPromoted: boolean;
  isDemoted: boolean;
  trend: TrendStatus;
  trendReason: string;
  accuracyAverage: number;
  responseTimeAverage: number;
  totalSessionsAnalyzed: number;
  bestDomain: string;
  areaToPractice: string;
}

class RankingService {
  private weights: RankingWeightsConfig = { ...DEFAULT_RANKING_WEIGHTS };

  /**
   * Look up rank definition by ID
   */
  public getRankDef(rankId: PatientRank): RankDefinition {
    return ALL_18_RANKS.find((r) => r.id === rankId) || ALL_18_RANKS[0];
  }

  /**
   * Get rank index in the 18-level ladder (0 to 17)
   */
  public getRankIndex(rankId: PatientRank): number {
    const idx = ALL_18_RANKS.findIndex((r) => r.id === rankId);
    return idx >= 0 ? idx : 0;
  }

  /**
   * Calculate single session score (0 - 100)
   */
  public computeSessionScore(session: GameSessionResult): number {
    // 1. Accuracy Component (0 - 100)
    const accuracy = Math.min(100, Math.max(0, session.accuracy || 0));

    // 2. Response Time / Speed Component (Ideal duration: 30-90 seconds)
    // Elderly-friendly curve: rewards calm, reasonable pace without penalizing thoughtfulness
    let timeFactor = 100;
    if (session.durationSeconds > 180) {
      timeFactor = Math.max(50, 100 - (session.durationSeconds - 180) * 0.3);
    } else if (session.durationSeconds < 10) {
      timeFactor = 85; // Too fast, likely random tapping
    }

    // 3. Difficulty Weight Multiplier
    const diffBonus: Record<DifficultyLevel, number> = {
      beginner: 70,
      easy: 80,
      moderate: 90,
      advanced: 100
    };
    const difficultyScore = diffBonus[session.difficulty] || 80;

    // 4. Mistake Penalty vs Accuracy
    const mistakeDeduction = Math.min(25, (session.mistakes || 0) * 5);
    const effectiveAccuracy = Math.max(0, accuracy - mistakeDeduction);

    // 5. Completion Score
    const completionScore = session.score > 0 ? 100 : 50;

    const weightedScore =
      effectiveAccuracy * this.weights.accuracy +
      timeFactor * this.weights.responseTime +
      difficultyScore * this.weights.difficulty +
      completionScore * this.weights.completion +
      accuracy * this.weights.consistency;

    return Math.min(100, Math.max(0, Math.round(weightedScore)));
  }

  /**
   * Evaluate overall performance score and determine rank from rolling session window
   */
  public evaluatePatientRank(
    currentRank: PatientRank,
    recentSessions: GameSessionResult[]
  ): RankEvaluationResult {
    if (!recentSessions || recentSessions.length === 0) {
      const defaultDef = this.getRankDef(currentRank || 'BEGINNER_1');
      const nextDef = ALL_18_RANKS[this.getRankIndex(defaultDef.id) + 1] || null;
      return {
        currentRank: defaultDef.id,
        previousRank: defaultDef.id,
        rankDef: defaultDef,
        nextRankDef: nextDef,
        overallScore: 0,
        rankProgress: 0,
        isPromoted: false,
        isDemoted: false,
        trend: 'stable',
        trendReason: 'Starting your cognitive journey! Complete activities to build progress.',
        accuracyAverage: 0,
        responseTimeAverage: 0,
        totalSessionsAnalyzed: 0,
        bestDomain: 'Visual Memory',
        areaToPractice: 'Attention Challenge'
      };
    }

    // Rolling window of recent sessions (last 8 sessions for responsive yet smooth trends)
    const rollingWindow = recentSessions.slice(-8);
    const sessionScores = rollingWindow.map((s) => this.computeSessionScore(s));

    // Calculate rolling averages
    const scoreSum = sessionScores.reduce((acc, val) => acc + val, 0);
    const overallScore = Math.round(scoreSum / sessionScores.length);

    const accuracySum = rollingWindow.reduce((acc, s) => acc + s.accuracy, 0);
    const accuracyAverage = Math.round(accuracySum / rollingWindow.length);

    const timeSum = rollingWindow.reduce((acc, s) => acc + s.durationSeconds, 0);
    const responseTimeAverage = Math.round(timeSum / rollingWindow.length);

    // Calculate trend: compare recent 3 sessions vs previous 3
    let trend: TrendStatus = 'stable';
    let trendReason = 'Your recent performance is steady and balanced.';

    if (rollingWindow.length >= 4) {
      const recentSlice = rollingWindow.slice(-3);
      const olderSlice = rollingWindow.slice(0, -3);
      const recentAvg = recentSlice.reduce((a, b) => a + b.accuracy, 0) / recentSlice.length;
      const olderAvg = olderSlice.reduce((a, b) => a + b.accuracy, 0) / olderSlice.length;

      if (recentAvg >= olderAvg + 8) {
        trend = 'improving';
        trendReason = 'Your recent performance is improving with steady recall! ↑';
      } else if (recentAvg <= olderAvg - 12) {
        trend = 'needs-practice';
        trendReason = 'Take a moment to relax and practice gentle memory exercises.';
      }
    }

    // Find candidate rank from overall score
    let candidateRankIndex = 0;
    for (let i = ALL_18_RANKS.length - 1; i >= 0; i--) {
      if (overallScore >= ALL_18_RANKS[i].scoreThreshold) {
        candidateRankIndex = i;
        break;
      }
    }

    const currentRankIdx = this.getRankIndex(currentRank || 'BEGINNER_1');
    let resolvedRankIdx = currentRankIdx;
    let isPromoted = false;
    let isDemoted = false;

    // Promotion Rule: If score qualifies for higher rank, promote immediately!
    if (candidateRankIndex > currentRankIdx) {
      resolvedRankIdx = currentRankIdx + 1; // Step up progressively 1 level at a time
      isPromoted = true;
    }
    // Demotion Rule: Require sustained decrease across at least 5 consecutive sessions before stepping down 1 level (NEVER on a single bad game)
    else if (candidateRankIndex < currentRankIdx && rollingWindow.length >= 5) {
      const currentThreshold = ALL_18_RANKS[currentRankIdx].scoreThreshold;
      const consistentlyLow = rollingWindow.every((s) => this.computeSessionScore(s) < currentThreshold - 4);
      if (consistentlyLow) {
        resolvedRankIdx = Math.max(0, currentRankIdx - 1);
        isDemoted = true;
      }
    }

    const finalRankDef = ALL_18_RANKS[resolvedRankIdx];
    const nextRankDef = ALL_18_RANKS[resolvedRankIdx + 1] || null;

    // Calculate progress percentage to next rank
    let rankProgress = 100;
    if (nextRankDef) {
      const curFloor = finalRankDef.scoreThreshold;
      const nextCeil = nextRankDef.scoreThreshold;
      const span = nextCeil - curFloor;
      const progressInSpan = Math.max(0, overallScore - curFloor);
      rankProgress = Math.min(99, Math.max(0, Math.round((progressInSpan / span) * 100)));
    }

    // Find best and practice domains
    const domainCounts: Record<string, { totalAcc: number; count: number }> = {};
    recentSessions.forEach((s) => {
      const dom = s.domain || 'memory';
      if (!domainCounts[dom]) domainCounts[dom] = { totalAcc: 0, count: 0 };
      domainCounts[dom].totalAcc += s.accuracy;
      domainCounts[dom].count++;
    });

    let bestDomain = 'Visual Memory';
    let areaToPractice = 'Attention Challenge';
    let maxAcc = -1;
    let minAcc = 101;

    Object.entries(domainCounts).forEach(([dom, data]) => {
      const avg = data.totalAcc / data.count;
      if (avg > maxAcc) {
        maxAcc = avg;
        bestDomain = dom.charAt(0).toUpperCase() + dom.slice(1);
      }
      if (avg < minAcc) {
        minAcc = avg;
        areaToPractice = dom.charAt(0).toUpperCase() + dom.slice(1);
      }
    });

    return {
      currentRank: finalRankDef.id,
      previousRank: currentRank || 'BEGINNER_1',
      rankDef: finalRankDef,
      nextRankDef,
      overallScore,
      rankProgress,
      isPromoted,
      isDemoted,
      trend,
      trendReason,
      accuracyAverage,
      responseTimeAverage,
      totalSessionsAnalyzed: rollingWindow.length,
      bestDomain,
      areaToPractice
    };
  }
}

export const rankingService = new RankingService();
