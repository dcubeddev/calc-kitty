import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../store/gameStore';

export function Header() {
  const navigate = useNavigate();
  const { playerName, totalKittyPoints, totalStars } = useGameStore();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b-2 border-[#FFD6DF] shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/map')}
          className="flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <span className="text-2xl">🎀</span>
          <span className="font-black text-xl text-[#FF6B8A] hidden sm:block">
            CalcKitty
          </span>
        </button>

        {/* Stats */}
        {playerName && (
          <div className="flex items-center gap-3">
            {/* Stars */}
            <div className="flex items-center gap-1 bg-[#FFF8E1] rounded-full px-3 py-1.5 border border-[#FFD700]">
              <span className="text-base">⭐</span>
              <span className="font-black text-[#5C2F47] text-sm">{totalStars}</span>
            </div>

            {/* Points */}
            <div className="flex items-center gap-1 bg-[#FFF0F3] rounded-full px-3 py-1.5 border border-[#FF91A4]">
              <span className="text-base">💕</span>
              <span className="font-black text-[#5C2F47] text-sm">{totalKittyPoints}</span>
            </div>

            {/* Player name */}
            <div className="hidden sm:flex items-center gap-1.5 bg-[#F9F0FF] rounded-full px-3 py-1.5 border border-[#C77DDE]">
              <span className="text-sm">🌸</span>
              <span className="font-bold text-[#5C2F47] text-sm">{playerName}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
