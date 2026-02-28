import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TopicProgress, SessionStats } from '../types';

interface GameState {
  playerName: string;
  totalKittyPoints: number;
  totalStars: number;
  totalCorrect: number;
  topicProgress: Record<string, TopicProgress>;
  currentSession: SessionStats | null;

  // Actions
  setPlayerName: (name: string) => void;
  startSession: (topicId: string, difficulty: 'beginner' | 'intermediate' | 'ap') => void;
  recordAnswer: (correct: boolean, firstTry: boolean) => void;
  endSession: () => SessionStats | null;
  resetProgress: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      playerName: '',
      totalKittyPoints: 0,
      totalStars: 0,
      totalCorrect: 0,
      topicProgress: {},
      currentSession: null,

      setPlayerName: (name) => set({ playerName: name }),

      startSession: (topicId, difficulty) => {
        set({
          currentSession: {
            questionsAnswered: 0,
            correctFirstTry: 0,
            starsEarned: 0,
            kittyPointsEarned: 0,
            topicId,
            difficulty,
          },
        });
      },

      recordAnswer: (correct, firstTry) => {
        const state = get();
        if (!state.currentSession) return;

        const starsForQuestion = correct ? (firstTry ? 3 : 2) : 0;
        const pointsForQuestion = correct ? (firstTry ? 100 : 50) : 0;

        const session = state.currentSession;
        const topicId = session.topicId;
        const existing = state.topicProgress[topicId] || {
          topicId,
          totalCorrect: 0,
          totalAttempted: 0,
          starsEarned: 0,
        };

        set({
          totalKittyPoints: state.totalKittyPoints + pointsForQuestion,
          totalStars: state.totalStars + starsForQuestion,
          totalCorrect: state.totalCorrect + (correct ? 1 : 0),
          topicProgress: {
            ...state.topicProgress,
            [topicId]: {
              ...existing,
              totalCorrect: existing.totalCorrect + (correct ? 1 : 0),
              totalAttempted: existing.totalAttempted + 1,
              starsEarned: existing.starsEarned + starsForQuestion,
            },
          },
          currentSession: {
            ...session,
            questionsAnswered: session.questionsAnswered + 1,
            correctFirstTry: session.correctFirstTry + (correct && firstTry ? 1 : 0),
            starsEarned: session.starsEarned + starsForQuestion,
            kittyPointsEarned: session.kittyPointsEarned + pointsForQuestion,
          },
        });
      },

      endSession: () => {
        const session = get().currentSession;
        set({ currentSession: null });
        return session;
      },

      resetProgress: () => {
        set({
          totalKittyPoints: 0,
          totalStars: 0,
          totalCorrect: 0,
          topicProgress: {},
          currentSession: null,
        });
      },
    }),
    {
      name: 'calc-kitty-game',
      partialize: (state) => ({
        playerName: state.playerName,
        totalKittyPoints: state.totalKittyPoints,
        totalStars: state.totalStars,
        totalCorrect: state.totalCorrect,
        topicProgress: state.topicProgress,
      }),
    }
  )
);
