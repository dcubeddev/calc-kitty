import { useEffect, useRef } from 'react';
import { KittySensei } from '../ui/KittySensei';
import { StarBurst, KittyPointsBadge } from '../ui/StarBurst';
import { Card } from '../ui/Card';

interface FeedbackPanelProps {
  isCorrect: boolean;
  feedbackText: string;
  isStreaming: boolean;
  stars: number;
  points: number;
  encouragement: string;
  hint?: string;
  onShowHint?: () => void;
  showHint?: boolean;
}

export function FeedbackPanel({
  isCorrect,
  feedbackText,
  isStreaming,
  stars,
  points,
  encouragement,
  hint,
  onShowHint,
  showHint,
}: FeedbackPanelProps) {
  const textRef = useRef<HTMLDivElement>(null);

  // Auto-scroll as text streams in
  useEffect(() => {
    if (isStreaming && textRef.current) {
      textRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [feedbackText, isStreaming]);

  return (
    <Card
      className={`w-full border-2 ${
        isCorrect ? 'border-[#4CAF50] bg-[#F0FFF4]' : 'border-[#FF91A4] bg-[#FFF5F7]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <KittySensei
          mood={isCorrect ? 'cheering' : 'sad'}
          size="sm"
        />

        <div className="flex-1">
          <p className={`font-black text-lg ${isCorrect ? 'text-[#1A5C2F]' : 'text-[#8B1A2F]'}`}>
            {isCorrect ? '🎉 Correct!' : '💕 Not quite!'}
          </p>
          <p className="text-[#9A6675] text-sm font-semibold mt-0.5">
            {encouragement}
          </p>
        </div>

        {/* Stars + points */}
        <div className="flex flex-col items-end gap-1">
          <StarBurst count={stars} animate size="sm" />
          {points > 0 && <KittyPointsBadge points={points} animate />}
        </div>
      </div>

      {/* Hint button (shown before answering) */}
      {hint && !isCorrect && !feedbackText && onShowHint && (
        <button
          onClick={onShowHint}
          className="mb-3 text-sm font-bold text-[#C77DDE] hover:text-[#9B50C8] underline underline-offset-2 flex items-center gap-1"
        >
          <span>🌸</span>
          {showHint ? 'Hint: ' + hint : 'Show hint'}
        </button>
      )}

      {/* Hint revealed */}
      {hint && showHint && !feedbackText && (
        <div className="mb-3 bg-[#F9F0FF] rounded-xl px-3 py-2 text-[#5C2F47] text-sm font-semibold border border-[#E8D0FF]">
          <span className="text-[#C77DDE] font-black">Hint: </span>{hint}
        </div>
      )}

      {/* Explanation text (streaming) */}
      {feedbackText && (
        <div
          ref={textRef}
          className="math-display text-[#3D1A2A] text-sm sm:text-base leading-relaxed"
        >
          {feedbackText}
          {isStreaming && (
            <span className="inline-block w-2 h-4 bg-[#FF91A4] rounded-sm ml-0.5 animate-pulse" />
          )}
        </div>
      )}

      {/* Loading spinner */}
      {!feedbackText && isStreaming && (
        <div className="flex items-center gap-2 text-[#9A6675] text-sm font-semibold">
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="w-2 h-2 bg-[#FF91A4] rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <span>Kitty Sensei is explaining...</span>
        </div>
      )}
    </Card>
  );
}
