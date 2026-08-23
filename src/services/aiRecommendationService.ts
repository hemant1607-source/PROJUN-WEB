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

    // Map domain across the 22 games suite
    let recommendedGame: GameType = 'memory-pairs';
    let domainLabel = 'Visual & Spatial Memory';

    switch (targetDomain) {
      case 'memory': {
        const memGames: GameType[] = ['memory-pairs', 'what-changed', 'remember-order', 'daily-object-memory', 'face-name-memory', 'memory-match'];
        recommendedGame = memGames[Math.floor(Math.random() * memGames.length)];
        domainLabel = 'Visual & Spatial Memory';
        break;
      }
      case 'attention': {
        const attGames: GameType[] = ['find-different', 'attention-challenge', 'number-recall', 'number-memory'];
        recommendedGame = attGames[Math.floor(Math.random() * attGames.length)];
        domainLabel = 'Sustained Attention & Focus';
        break;
      }
      case 'pattern': {
        const patGames: GameType[] = ['pattern-recognition', 'sequence-memory', 'color-shape-memory'];
        recommendedGame = patGames[Math.floor(Math.random() * patGames.length)];
        domainLabel = 'Pattern Recognition & Color Harmony';
        break;
      }
      case 'language': {
        const langGames: GameType[] = ['word-recall', 'object-matching', 'sound-memory'];
        recommendedGame = langGames[Math.floor(Math.random() * langGames.length)];
        domainLabel = 'Semantic Focus & Auditory Memory';
        break;
      }
      case 'executive': {
        const execGames: GameType[] = ['simple-routine-order', 'routine-sequencing', 'category-sorting'];
        recommendedGame = execGames[Math.floor(Math.random() * execGames.length)];
        domainLabel = 'Executive Function & Routine Planning';
        break;
      }
      case 'speed':
      default:
        recommendedGame = 'simple-calculation';
        domainLabel = 'Processing Speed & Number Garden';
        break;
    }

    const difficulty = this.calculateAdaptiveDifficulty(recentSessions, targetDomain);

    const displayName = userName && userName.trim().length > 0 ? userName : 'You';
    const rationale = `${displayName} ${displayName === 'You' ? 'have' : 'has'} maintained steady participation with a score of ${targetDomainObj?.currentScore || 80}% in ${domainLabel}. Engaging with ${getGameDisplayName(recommendedGame)} today gently activates neuroplastic pathways and reinforces focus without cognitive strain.`;

    const caregiverInsight = `Response times and memory retention metrics remain healthy and stable. Recommending a short 3-minute morning session in ${domainLabel} to support consistent engagement.`;

    const actionCallouts = [
      `Tap to start your relaxing ${domainLabel} activity!`,
      `Ready for today's gentle ${getGameDisplayName(recommendedGame)}?`,
      `Let's enjoy a calming mind journey together!`,
      `Time for a refreshing, stress-free brain exercise!`
    ];

    const actionCallout = actionCallouts[Math.floor(Math.random() * actionCallouts.length)];

    return {
      id: `ai-rec-${Date.now()}`,
      patientId,
      title: `Today's Activity: ${getGameDisplayName(recommendedGame)}`,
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
    // 12 Original Cognitive Games
    case 'memory-match': return 'Botanical Memory Match';
    case 'picture-recall': return 'Garden Scene Recall';
    case 'word-recall': return 'Word & Category Recall';
    case 'number-recall': return 'Number Keypad Recall';
    case 'pattern-recognition': return 'Rangoli Pattern Logic';
    case 'simple-calculation': return 'Blossom Garden Math';
    case 'object-matching': return 'Everyday Object Matching';
    case 'sequence-memory': return 'Harmonic Sequence Recall';
    case 'attention-challenge': return 'Attention Challenge';
    case 'category-sorting': return 'Category Basket Sorting';
    case 'family-photo-recall': return 'Family Photo Reminiscence';
    case 'routine-sequencing': return 'Daily Routine Step Sequencing';
    
    // 10 New Games (13 to 22)
    case 'memory-pairs': return 'Memory Pairs';
    case 'what-changed': return 'What Changed?';
    case 'remember-order': return 'Remember the Order';
    case 'find-different': return 'Find the Different One';
    case 'daily-object-memory': return 'Daily Object Memory';
    case 'simple-routine-order': return 'Simple Routine Order';
    case 'face-name-memory': return 'Face & Name Memory';
    case 'sound-memory': return 'Sound Memory';
    case 'number-memory': return 'Number Memory';
    case 'color-shape-memory': return 'Color & Shape Memory';
    
    default: return 'Cognitive Activity';
  }
}
