interface KittySenseiProps {
  mood?: 'neutral' | 'happy' | 'thinking' | 'cheering' | 'sad';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const moodEmoji: Record<string, string> = {
  neutral: '😊',
  happy: '😄',
  thinking: '🤔',
  cheering: '🎉',
  sad: '😢',
};

const moodColors: Record<string, string> = {
  neutral: '#FF91A4',
  happy: '#FFD700',
  thinking: '#C77DDE',
  cheering: '#FF6B35',
  sad: '#5BB8F5',
};

const sizeConfig = {
  sm: { outer: 'w-16 h-16', bow: 'text-2xl', face: 'text-2xl', ribbon: 'w-4 h-3' },
  md: { outer: 'w-24 h-24', bow: 'text-3xl', face: 'text-3xl', ribbon: 'w-5 h-4' },
  lg: { outer: 'w-32 h-32', bow: 'text-5xl', face: 'text-5xl', ribbon: 'w-7 h-5' },
};

export function KittySensei({
  mood = 'neutral',
  size = 'md',
  className = '',
}: KittySenseiProps) {
  const config = sizeConfig[size];
  const color = moodColors[mood];
  const emoji = moodEmoji[mood];

  return (
    <div className={`relative ${config.outer} ${className}`}>
      {/* Body/head circle */}
      <div
        className={`
          ${config.outer} rounded-full flex items-center justify-center
          shadow-lg border-4 border-white
          ${mood === 'cheering' ? 'animate-bounce-soft' : ''}
          ${mood === 'happy' ? 'animate-wiggle' : ''}
        `}
        style={{ backgroundColor: color }}
      >
        {/* Face emoji */}
        <span className={`${config.face} select-none`}>{emoji}</span>
      </div>

      {/* Bow on top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <span className={`${config.bow} select-none`}>🎀</span>
      </div>

      {/* Sparkles for cheering */}
      {mood === 'cheering' && (
        <>
          <span className="absolute -right-2 top-0 text-sm animate-bounce-soft">✨</span>
          <span className="absolute -left-2 top-2 text-xs animate-bounce-soft" style={{ animationDelay: '0.2s' }}>⭐</span>
        </>
      )}
    </div>
  );
}
