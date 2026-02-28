import type { Topic } from '../types';

export const TOPICS: Topic[] = [
  {
    id: 'precalc',
    name: 'Sakura Grove',
    emoji: '🌸',
    island: 'Precalculus Review',
    description: 'Revisit functions, trigonometry, and exponentials to build your foundation.',
    color: '#FF91A4',
    bgColor: '#FFF0F3',
    requiredToUnlock: 0,
    subtopics: [
      { id: 'functions', name: 'Functions & Graphs', description: 'Domain, range, transformations, composition, and inverses.' },
      { id: 'polynomials', name: 'Polynomials & Rationals', description: 'End behavior, zeros, asymptotes, and partial fractions.' },
      { id: 'trig', name: 'Trigonometry', description: 'Unit circle, identities, inverse trig, and solving equations.' },
      { id: 'explog', name: 'Exponentials & Logarithms', description: 'Properties, equations, and applications of e, ln, and log.' },
    ],
  },
  {
    id: 'limits',
    name: 'Limit Lagoon',
    emoji: '🏝️',
    island: 'Limits & Continuity',
    description: 'Explore how functions behave as they approach a value.',
    color: '#5BB8F5',
    bgColor: '#F0F8FF',
    requiredToUnlock: 5,
    subtopics: [
      { id: 'intuitive-limits', name: 'Intuitive Limits', description: 'Understanding limits graphically, numerically, and algebraically.' },
      { id: 'limit-laws', name: 'Limit Laws', description: 'Direct substitution, factoring, rationalizing, and squeeze theorem.' },
      { id: 'continuity', name: 'Continuity', description: 'Types of discontinuities and the Intermediate Value Theorem.' },
      { id: 'limits-infinity', name: 'Limits at Infinity', description: 'Horizontal asymptotes and behavior as x → ±∞.' },
    ],
  },
  {
    id: 'derivatives',
    name: 'Derivative Dunes',
    emoji: '🎀',
    island: 'Derivatives',
    description: 'Master the rules of differentiation and their applications.',
    color: '#C77DDE',
    bgColor: '#F9F0FF',
    requiredToUnlock: 10,
    subtopics: [
      { id: 'def-derivative', name: 'Definition of Derivative', description: 'Limit definition, tangent lines, and differentiability.' },
      { id: 'basic-rules', name: 'Basic Differentiation Rules', description: 'Power, product, quotient rules; derivatives of trig, exp, log.' },
      { id: 'chain-rule', name: 'Chain Rule', description: 'Differentiating composite functions.' },
      { id: 'implicit', name: 'Implicit Differentiation', description: 'Differentiating implicitly defined curves.' },
    ],
  },
  {
    id: 'appderivatives',
    name: 'Application Valley',
    emoji: '🌺',
    island: 'Applications of Derivatives',
    description: 'Use derivatives to analyze functions and solve real-world problems.',
    color: '#FF6B35',
    bgColor: '#FFF4F0',
    requiredToUnlock: 15,
    subtopics: [
      { id: 'mean-value', name: 'Mean Value Theorem', description: 'MVT, Rolle\'s Theorem, and their implications.' },
      { id: 'optimization', name: 'Optimization', description: 'Finding absolute and relative extrema using critical points.' },
      { id: 'curve-sketching', name: 'Curve Sketching', description: 'First/second derivative tests, concavity, inflection points.' },
      { id: 'related-rates', name: "Related Rates & L'Hôpital", description: 'Related rates problems and L\'Hôpital\'s rule for indeterminate forms.' },
    ],
  },
  {
    id: 'integrals',
    name: 'Integral Island',
    emoji: '✨',
    island: 'Integrals & FTC',
    description: 'Discover antiderivatives and the Fundamental Theorem of Calculus.',
    color: '#4CAF50',
    bgColor: '#F0FFF4',
    requiredToUnlock: 20,
    subtopics: [
      { id: 'riemann', name: 'Riemann Sums', description: 'Left, right, midpoint, and trapezoidal approximations.' },
      { id: 'ftc', name: 'Fundamental Theorem of Calculus', description: 'FTC Parts 1 and 2, connecting derivatives and integrals.' },
      { id: 'u-sub', name: 'u-Substitution', description: 'Reverse chain rule technique for integration.' },
      { id: 'definite', name: 'Definite Integrals', description: 'Properties, area interpretation, and applications.' },
    ],
  },
  {
    id: 'summit',
    name: 'Sanrio Summit',
    emoji: '🌟',
    island: 'AP Calculus AB Mixed',
    description: 'Challenge yourself with mixed AP Calculus AB exam-style questions!',
    color: '#FFD700',
    bgColor: '#FFFEF0',
    requiredToUnlock: 25,
    subtopics: [
      { id: 'mixed-mc', name: 'Mixed Multiple Choice', description: 'Full AP-style multiple choice across all topics.' },
      { id: 'ap-limits', name: 'AP: Limits & Continuity', description: 'AP-level limit and continuity problems.' },
      { id: 'ap-derivatives', name: 'AP: Derivatives', description: 'AP-level differentiation and applications.' },
      { id: 'ap-integrals', name: 'AP: Integrals', description: 'AP-level integration and FTC applications.' },
    ],
  },
];

export const DIFFICULTY_LABELS = {
  beginner: { label: '🌸 Warm Up', emoji: '🌸', description: 'Build your foundation' },
  intermediate: { label: '🌺 Practice', emoji: '🌺', description: 'Sharpen your skills' },
  ap: { label: '⭐ AP Challenge', emoji: '⭐', description: 'Exam-ready questions' },
};

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find(t => t.id === id);
}

export function isTopicUnlocked(topicId: string, totalCorrect: number): boolean {
  const topic = getTopicById(topicId);
  if (!topic) return false;
  return totalCorrect >= topic.requiredToUnlock;
}
