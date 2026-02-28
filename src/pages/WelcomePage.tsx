import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { FloatingPetals } from '../components/layout/FloatingPetals';
import { KittySensei } from '../components/ui/KittySensei';

export function WelcomePage() {
  const navigate = useNavigate();
  const { playerName, setPlayerName, totalKittyPoints, totalStars } = useGameStore();
  const [inputName, setInputName] = useState(playerName);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  useEffect(() => {
    if (playerName) {
      setShowWelcomeBack(true);
    }
  }, [playerName]);

  const handleStart = () => {
    const name = inputName.trim() || 'Kitty Friend';
    setPlayerName(name);
    navigate('/map');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFE4EF] via-[#FFF5F7] to-[#F9F0FF] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />

      <div className="relative z-10 w-full max-w-md mx-auto text-center">
        {/* Main title card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-[2.5rem] shadow-2xl border-4 border-[#FFD6DF] p-8 sm:p-10">
          {/* Kitty Sensei */}
          <div className="flex justify-center mb-6">
            <KittySensei mood="happy" size="lg" className="animate-bounce-soft" />
          </div>

          {/* Title */}
          <h1 className="font-black text-4xl sm:text-5xl mb-2 leading-tight">
            <span className="gradient-text">CalcKitty</span>
          </h1>
          <p className="text-[#FF91A4] font-black text-lg mb-1">✨ Math Adventure ✨</p>
          <p className="text-[#9A6675] font-semibold text-sm mb-6">
            From Precalculus to AP Calculus AB 🎀
          </p>

          {/* Returning player stats */}
          {showWelcomeBack && playerName && (
            <div className="bg-[#FFF0F3] rounded-2xl px-4 py-3 mb-6 border border-[#FFD6DF]">
              <p className="font-black text-[#FF6B8A] text-sm mb-2">
                Welcome back, {playerName}! 🌸
              </p>
              <div className="flex justify-center gap-4">
                <div className="text-center">
                  <p className="font-black text-xl text-[#FFD700]">⭐ {totalStars}</p>
                  <p className="text-xs text-[#9A6675] font-semibold">Stars</p>
                </div>
                <div className="w-px bg-[#FFD6DF]" />
                <div className="text-center">
                  <p className="font-black text-xl text-[#FF91A4]">🎀 {totalKittyPoints}</p>
                  <p className="text-xs text-[#9A6675] font-semibold">Kitty Points</p>
                </div>
              </div>
            </div>
          )}

          {/* Name input */}
          <div className="mb-6">
            <label className="block text-[#5C2F47] font-bold text-sm mb-2 text-left">
              🌸 Your Name
            </label>
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStart()}
              placeholder="Enter your name..."
              maxLength={20}
              className="w-full bg-[#FFF5F7] border-2 border-[#FFD6DF] rounded-2xl px-4 py-3 font-bold text-[#5C2F47] placeholder-[#C5A0AD] focus:outline-none focus:border-[#FF91A4] text-base"
            />
          </div>

          {/* Start button */}
          <Button
            variant="primary"
            size="lg"
            onClick={handleStart}
            className="w-full text-lg font-black"
          >
            🏝️ Start Adventure!
          </Button>

          {/* Features */}
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { emoji: '🎀', label: 'Kawaii Learning' },
              { emoji: '✨', label: 'Claude AI Tutor' },
              { emoji: '⭐', label: 'Earn Stars' },
            ].map(({ emoji, label }) => (
              <div key={label} className="bg-[#FFF0F3] rounded-xl p-2 border border-[#FFE4EB]">
                <div className="text-2xl mb-1">{emoji}</div>
                <p className="text-[#9A6675] text-xs font-bold">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <p className="text-[#9A6675] font-semibold text-sm mt-4 opacity-70">
          Powered by Claude AI 🌸 Inspired by Hello Kitty Island Adventure
        </p>
      </div>
    </div>
  );
}
