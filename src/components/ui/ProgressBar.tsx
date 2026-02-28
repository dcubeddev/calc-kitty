interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({
  value,
  color = '#FF91A4',
  label,
  showPercent = false,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between mb-1 text-sm font-semibold text-[#5C2F47]">
          {label && <span>{label}</span>}
          {showPercent && <span>{Math.round(clamped)}%</span>}
        </div>
      )}
      <div className="w-full bg-[#FFD6DF] rounded-full h-4 overflow-hidden shadow-inner">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out relative"
          style={{ width: `${clamped}%`, backgroundColor: color }}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  );
}
