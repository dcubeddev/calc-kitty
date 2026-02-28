import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { TOPICS, DIFFICULTY_LABELS, isTopicUnlocked } from '../data/curriculum';
import { Button } from '../components/ui/Button';
import { Header } from '../components/layout/Header';
import { FloatingPetals } from '../components/layout/FloatingPetals';
import { ProgressBar } from '../components/ui/ProgressBar';
import type { Difficulty } from '../types';

export function IslandMapPage() {
  const navigate = useNavigate();
  const { totalCorrect, topicProgress, playerName } = useGameStore();
  const [selected, setSelected] = useState<{ topicId: string; difficulty: Difficulty } | null>(null);
  const [showDifficultyFor, setShowDifficultyFor] = useState<string | null>(null);

  const handleTopicClick = (topicId: string) => {
    if (!isTopicUnlocked(topicId, totalCorrect)) return;
    setShowDifficultyFor(showDifficultyFor === topicId ? null : topicId);
  };

  const handleStart = () => {
    if (!selected) return;
    navigate(`/practice/${selected.topicId}?difficulty=${selected.difficulty}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFE4EF] via-[#FFF5F7] to-[#F9F0FF] relative">
      <FloatingPetals />
      <Header />

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Welcome */}
        <div className="text-center mb-6">
          <h1 className="font-black text-3xl sm:text-4xl gradient-text mb-1">
            Island Map 🏝️
          </h1>
          <p className="text-[#9A6675] font-semibold">
            {playerName ? `${playerName}'s Math Adventure` : 'Choose your island!'}
          </p>
        </div>

        {/* Progress overview */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-6 border-2 border-[#FFD6DF] shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-black text-[#5C2F47] text-sm">Overall Progress</span>
            <span className="font-black text-[#FF91A4] text-sm">{totalCorrect} correct ✨</span>
          </div>
          <ProgressBar value={(totalCorrect / 30) * 100} />
        </div>

        {/* Topic islands */}
        <div className="space-y-4">
          {TOPICS.map((topic, index) => {
            const unlocked = isTopicUnlocked(topic.id, totalCorrect);
            const progress = topicProgress[topic.id];
            const correctCount = progress?.totalCorrect ?? 0;
            const isOpen = showDifficultyFor === topic.id;

            return (
              <div key={topic.id} className="relative">
                {/* Lock connector line */}
                {index < TOPICS.length - 1 && (
                  <div className="absolute left-8 bottom-0 w-0.5 h-4 bg-[#FFD6DF] z-0" style={{ bottom: '-16px' }} />
                )}

                {/* Topic card */}
                <div
                  className={`
                    relative rounded-3xl border-2 transition-all duration-300 overflow-hidden shadow-md
                    ${unlocked
                      ? 'bg-white hover:shadow-lg cursor-pointer'
                      : 'bg-white/50 cursor-not-allowed opacity-60'}
                    ${isOpen ? 'border-[#FF91A4] shadow-xl' : 'border-[#FFD6DF]'}
                  `}
                  onClick={() => handleTopicClick(topic.id)}
                >
                  {/* Color accent bar */}
                  <div className="h-1.5 w-full" style={{ backgroundColor: topic.color }} />

                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      {/* Island emoji + lock */}
                      <div
                        className={`
                          w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm flex-shrink-0
                          ${unlocked ? '' : 'grayscale'}
                        `}
                        style={{ backgroundColor: topic.bgColor }}
                      >
                        {unlocked ? topic.emoji : '🔒'}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="font-black text-[#3D1A2A] text-base">{topic.name}</h2>
                          {!unlocked && (
                            <span className="text-xs font-bold text-[#9A6675] bg-[#F5F0F2] rounded-full px-2 py-0.5 border border-[#E8DDE0]">
                              Need {topic.requiredToUnlock} correct
                            </span>
                          )}
                        </div>
                        <p className="text-[#9A6675] text-xs font-semibold truncate">{topic.island}</p>

                        {/* Progress bar */}
                        {unlocked && (
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex-1">
                              <ProgressBar
                                value={(correctCount / 5) * 100}
                                color={topic.color}
                              />
                            </div>
                            <span className="text-xs font-black text-[#5C2F47] whitespace-nowrap">
                              {correctCount}/5
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Chevron */}
                      {unlocked && (
                        <span
                          className={`text-[#FF91A4] text-xl transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-90' : ''}`}
                        >
                          ›
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Difficulty picker (expanded) */}
                  {isOpen && unlocked && (
                    <div
                      className="border-t-2 border-[#FFD6DF] p-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p className="font-black text-[#5C2F47] text-sm mb-3">Choose difficulty:</p>
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {(Object.entries(DIFFICULTY_LABELS) as [Difficulty, typeof DIFFICULTY_LABELS[Difficulty]][]).map(
                          ([diff, info]) => (
                            <button
                              key={diff}
                              onClick={() => setSelected({ topicId: topic.id, difficulty: diff })}
                              className={`
                                p-3 rounded-2xl border-2 text-center transition-all
                                ${selected?.topicId === topic.id && selected.difficulty === diff
                                  ? 'border-[#FF91A4] bg-[#FFF0F3] shadow-md scale-[1.02]'
                                  : 'border-[#FFD6DF] bg-white hover:border-[#FF91A4] hover:bg-[#FFF0F3]'}
                              `}
                            >
                              <div className="text-xl mb-1">{info.emoji}</div>
                              <div className="text-xs font-black text-[#5C2F47] leading-tight">{info.label.split(' ').slice(1).join(' ')}</div>
                              <div className="text-[10px] text-[#9A6675] font-semibold mt-0.5">{info.description}</div>
                            </button>
                          )
                        )}
                      </div>

                      {/* Subtopics */}
                      <div className="mb-4">
                        <p className="font-bold text-[#9A6675] text-xs mb-2">Topics covered:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {topic.subtopics.map(sub => (
                            <span
                              key={sub.id}
                              className="text-xs font-semibold bg-[#FFF5F7] text-[#9A6675] rounded-full px-2.5 py-1 border border-[#FFE4EB]"
                            >
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="primary"
                        size="md"
                        className="w-full font-black"
                        disabled={!selected || selected.topicId !== topic.id}
                        onClick={handleStart}
                      >
                        🌸 Start Practice!
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unlock guide */}
        <div className="mt-6 bg-white/60 rounded-2xl p-4 border border-[#FFD6DF] text-center">
          <p className="text-[#9A6675] font-semibold text-sm">
            🔓 Unlock islands by answering questions correctly!
            <br />
            <span className="text-[#FF91A4] font-black">Complete 5 questions per island to advance!</span>
          </p>
        </div>
      </main>
    </div>
  );
}
