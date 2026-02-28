export type Difficulty = 'beginner' | 'intermediate' | 'ap';

export interface Subtopic {
  id: string;
  name: string;
  description: string;
}

export interface Topic {
  id: string;
  name: string;
  emoji: string;
  island: string;
  description: string;
  color: string;
  bgColor: string;
  subtopics: Subtopic[];
  requiredToUnlock: number; // total correct answers needed from previous topics
}

export interface Question {
  question: string;
  choices: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  encouragement: string;
  topic: string;
  subtopic: string;
  difficulty: Difficulty;
}

export type QuestionState = 'loading' | 'ready' | 'answered' | 'explained';
export type AnswerResult = 'correct' | 'incorrect' | null;

export interface SessionStats {
  questionsAnswered: number;
  correctFirstTry: number;
  starsEarned: number;
  kittyPointsEarned: number;
  topicId: string;
  difficulty: Difficulty;
}

export interface TopicProgress {
  topicId: string;
  totalCorrect: number;
  totalAttempted: number;
  starsEarned: number;
}
