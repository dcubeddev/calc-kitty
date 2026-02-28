import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { Header } from '../components/layout/Header';
import { FloatingPetals } from '../components/layout/FloatingPetals';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { KittySensei } from '../components/ui/KittySensei';
import { StarBurst } from '../components/ui/StarBurst';

// Confetti piece
interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  emoji: string;
}

const CONFETTI_EMOJIS = ['🌸', '⭐', '🎀', '✨', '💕', '🌺'];
const CONFETTI_COLORS = ['#FF91A4', '#FFD700', '#C77DDE', '#5BB8F5', '#4CAF50', '#FF6B35'];

export function ResultsPage() {
  const navigate = useNavigate();
  const { currentSession, endSession, totalKittyPoints, totalStars, playerName } = useGameStore();
  const [session, setSession] = useState(() => currentSession);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const s = endSession();
    if (s) setSession(s);

    // Generate confetti
    const pieces: ConfettiPiece[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
    }));
    setConfetti(pieces);

    setTimeout(() => setShowContent(true), 200);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session) {
    // No session data — redirect to map
    navigate('/map');
    return null;
  }

  const accuracy = session.questionsAnswered > 0
    ? Math.round((session.correctFirstTry / session.questionsAnswered) * 100)
    : 0;

  const mood = accuracy >= 80 ? 'cheering' : accuracy >= 50 ? 'happy' : 'neutral';

  const getMessage = () => {
    if (accuracy >= 90) return "You're a math superstar! Kitty Sensei is SO proud! 🌟";
    if (accuracy >= 70) return "Amazing work! You're getting really good at this! 🎀";
    if (accuracy >= 50) return "Good effort! Keep practicing and you'll master it! 🌸";
    return "Every expert was once a beginner! Keep going! 💕";
  };

  const averageStars = session.questionsAnswered > 0
    ? Math.round(session.starsEarned / session.questionsAnswered)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFE4EF] via-[#FFF5F7] to-[#F9F0FF] relative overflow-hidden">
      <FloatingPetals />

      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="fixed pointer-events-none z-20 animate-confetti-fall text-2xl"
          style={{
            left: `${piece.left}%`,
            top: '-30px',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {piece.emoji}
        </div>
      ))}

      <Header />

      <main className="relative z-10 max-w-lg mx-auto px-4 py-6">
        {showContent && (
          <div className="space-y-5">
            {/* Main results card */}
            <Card className="text-center border-2 border-[#FFD6DF]">
              <div className="flex justify-center mb-4">
                <KittySensei mood={mood} size="lg" />
              </div>

              <h1 className="font-black text-3xl gradient-text mb-2">
                Session Complete!
              </h1>
              <p className="text-[#9A6675] font-semibold text-sm mb-5">
                {getMessage()}
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-[#FFF0F3] rounded-2xl p-3 border border-[#FFD6DF]">
                  <p className="text-3xl font-black text-[#FF6B8A]">{accuracy}%</p>
                  <p className="text-xs font-bold text-[#9A6675] mt-0.5">Accuracy</p>
                </div>
                <div className="bg-[#FFF8E1] rounded-2xl p-3 border border-[#FFE082]">
                  <p className="text-3xl font-black text-[#F57F17]">
                    {session.questionsAnswered}
                  </p>
                  <p className="text-xs font-bold text-[#9A6675] mt-0.5">Questions</p>
                </div>
                <div className="bg-[#FFF8E1] rounded-2xl p-3 border border-[#FFE082]">
                  <div className="flex justify-center mb-1">
                    <StarBurst count={averageStars} size="sm" />
                  </div>
                  <p className="text-xs font-bold text-[#9A6675]">Avg Stars</p>
                </div>
                <div className="bg-[#F9F0FF] rounded-2xl p-3 border border-[#E8D0FF]">
                  <p className="text-3xl font-black text-[#C77DDE]">
                    +{session.kittyPointsEarned}
                  </p>
                  <p className="text-xs font-bold text-[#9A6675] mt-0.5">Kitty Points</p>
                </div>
              </div>

              {/* Total stats */}
              <div className="bg-gradient-to-r from-[#FFF0F3] to-[#F9F0FF] rounded-2xl p-4 border border-[#FFD6DF]">
                <p className="font-black text-[#5C2F47] text-sm mb-3">
                  {playerName}'s All-Time Stats 🌟
                </p>
                <div className="flex justify-center gap-8">
                  <div className="text-center">
                    <p className="font-black text-2xl text-[#FFD700]">⭐ {totalStars}</p>
                    <p className="text-xs text-[#9A6675] font-semibold">Total Stars</p>
                  </div>
                  <div className="text-center">
                    <p className="font-black text-2xl text-[#FF91A4]">🎀 {totalKittyPoints}</p>
                    <p className="text-xs text-[#9A6675] font-semibold">Kitty Points</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Encouragement card */}
            <Card className="bg-gradient-to-r from-[#FFF0F3] to-[#F9F0FF] border-[#FFD6DF]">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🎀</span>
                <div>
                  <p className="font-black text-[#5C2F47] text-sm mb-1">Kitty Sensei says:</p>
                  <p className="text-[#9A6675] text-sm font-semibold">
                    {accuracy >= 80
                      ? "You're making incredible progress! Review the solutions for any mistakes and you'll be AP Calculus ready in no time! 🌸✨"
                      : "Don't give up! Every question you practice brings you closer to AP Calculus mastery. Kitty Sensei believes in you! 💕🌺"}
                  </p>
                </div>
              </div>
            </Card>

            {/* Action buttons */}
            <div className="flex flex-col gap-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full font-black"
                onClick={() => navigate(-1)}
              >
                🔄 Practice Again
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full font-black"
                onClick={() => navigate('/map')}
              >
                🏝️ Back to Island Map
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
