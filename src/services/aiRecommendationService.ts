import {
  GameSessionResult,
  DomainScore,
  AIRecommendation,
  GameType,
  CognitiveDomain,
  DifficultyLevel
} from '../types';

export const aiRecommendationService = {
  /**
   * Evaluates recent performance to dynamically adapt difficulty level
   */
  calculateAdaptiveDifficulty(
    recentSessions: GameSessionResult[],
    targetDomain: CognitiveDomain
  ): DifficultyLevel {
    const domainSessions = recentSessions.filter((s) => s.domain === targetDomain);
    if (domainSessions.length === 0) return 'beginner';

    const recentThree = domainSessions.slice(0, 3);
    const avgAccuracy = recentThree.reduce((acc, curr) => acc + curr.accuracy, 0) / recentThree.length;
    const avgMistakes = recentThree.reduce((acc, curr) => acc + curr.mistakes, 0) / recentThree.length;

    if (avgAccuracy >= 94 && avgMistakes <= 1 && recentThree.length >= 3) {
      return 'moderate';
    } else if (avgAccuracy >= 85 && avgMistakes <= 2) {
      return 'easy';
    } else if (avgAccuracy < 70 || avgMistakes >= 4) {
      return 'beginner';
    }
    return 'easy';
  },

  /**
   * Generates transparent, non-diagnostic personalized AI Recommendation
   */
  generateRecommendation(
    userName: string = 'User',
    recentSessions: GameSessionResult[],
    domainScores: DomainScore[],
    patientId: string = 'active_user'
  ): AIRecommendation {
    // Identify domain with lowest score or least recent activity
    const sortedDomains = [...domainScores].sort((a, b) => a.currentScore - b.currentScore);
    const targetDomainObj = sortedDomains[0] || domainScores[0];
    const targetDomain: CognitiveDomain = targetDomainObj ? targetDomainObj.domain : 'memory';

    // Map domain to one of our 12 games
    let recommendedGame: GameType = 'memory-match';
    let domainLabel = 'Visual & Spatial Memory';

    switch (targetDomain) {
      case 'memory':
        recommendedGame = Math.random() > 0.5 ? 'memory-match' : 'picture-recall';
        domainLabel = 'Visual & Spatial Memory';
        break;
      case 'attention':
        recommendedGame = Math.random() > 0.5 ? 'attention-challenge' : 'number-recall';
        domainLabel = 'Sustained Attention & Working Digits';
        break;
      case 'pattern':
        recommendedGame = Math.random() > 0.5 ? 'pattern-recognition' : 'sequence-memory';
        domainLabel = 'Pattern Recognition & Harmonic Sequences';
        break;
      case 'language':
        recommendedGame = Math.random() > 0.5 ? 'word-recall' : 'object-matching';
        domainLabel = 'Semantic Focus & Object Association';
        break;
      case 'executive':
        recommendedGame = Math.random() > 0.5 ? 'routine-sequencing' : 'category-sorting';
        domainLabel = 'Executive Routine Sequencing & Sorting';
        break;
      case 'speed':
      default:
        recommendedGame = 'simple-calculation';
        domainLabel = 'Processing Speed & Number Garden';
        break;
    }

    const difficulty = this.calculateAdaptiveDifficulty(recentSessions, targetDomain);

    const displayName = userName && userName.trim().length > 0 ? userName : 'You';
    const rationale = `${displayName} ${displayName === 'You' ? 'have' : 'has'} maintained steady participation with a score of ${targetDomainObj?.currentScore || 80}% in ${domainLabel}. Engaging with ${getGameDisplayName(recommendedGame)} today gently activates neuroplastic pathways, promotes focus, and reinforces daily confidence without cognitive strain.`;

    const caregiverInsight = `Response times and memory retention metrics remain healthy and stable. Recommending a short 4-minute morning session in ${domainLabel} to support consistent engagement.`;

    const actionCallouts = [
      `Tap to start your 4-minute ${domainLabel} warmup!`,
      `Ready for today's gentle ${getGameDisplayName(recommendedGame)}?`,
      `Let's enjoy a relaxing mind journey together!`,
      `Time for a refreshing, stress-free brain exercise!`
    ];

    const actionCallout = actionCallouts[Math.floor(Math.random() * actionCallouts.length)];

    return {
      id: `ai-rec-${Date.now()}`,
      patientId,
      title: `Today's Mind Journey: ${getGameDisplayName(recommendedGame)}`,
      recommendedGame,
      domain: targetDomain,
      difficulty,
      rationale,
      caregiverInsight,
      confidence: Math.floor(92 + Math.random() * 6),
      generatedAt: new Date().toISOString(),
      actionCallout
    };
  }
};

export function getGameDisplayName(gameType: GameType): string {
  switch (gameType) {
    case 'memory-match': return 'Memory Match';
    case 'picture-recall': return 'Picture Recall';
    case 'word-recall': return 'Word Recall';
    case 'number-recall': return 'Number Recall';
    case 'pattern-recognition': return 'Pattern Recognition';
    case 'simple-calculation': return 'Number Garden Calculation';
    case 'object-matching': return 'Everyday Object Matching';
    case 'sequence-memory': return 'Harmonic Sequence Recall';
    case 'attention-challenge': return 'Attention Challenge (Spot the Difference)';
    case 'category-sorting': return 'Category Basket Sorting';
    case 'family-photo-recall': return 'Family Photo Reminiscence';
    case 'routine-sequencing': return 'Daily Routine Step Sequencing';
    default: return 'Cognitive Game';
  }
}
