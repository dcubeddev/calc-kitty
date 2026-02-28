import { useGameStore } from '../../store/gameStore';

interface ScoreHUDProps {
  questionsAnswered: number;
  sessionStars: number;
  sessionPoints: number;
}

export function ScoreHUD({ questionsAnswered, sessionStars, sessionPoints }: ScoreHUDProps) {
  const { totalKittyPoints } = useGameStore();

  return (
    <div className="flex items-center justify-between bg-white/70 backdrop-blur-sm rounded-2xl px-4 py-2.5 border border-[#FFD6DF] shadow-sm">
      <div className="flex items-center gap-1">
        <span className="text-lg">📝</span>
        <span className="font-bold text-[#5C2F47] text-sm">
          Q{questionsAnswered + 1}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <span className="text-base">⭐</span>
          <span className="font-black text-[#5C2F47] text-sm">{sessionStars}</span>
        </div>

        <div className="flex items-center gap-1 bg-[#FFD700]/20 rounded-full px-2.5 py-0.5">
          <span className="text-base">🎀</span>
          <span className="font-black text-[#5C2F47] text-sm">{sessionPoints}</span>
          <span className="text-xs text-[#9A6675] font-semibold">pts</span>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-xs text-[#9A6675] font-semibold">
          <span>Total:</span>
          <span className="font-black text-[#FF6B8A]">{totalKittyPoints}</span>
        </div>
      </div>
    </div>
  );
}
