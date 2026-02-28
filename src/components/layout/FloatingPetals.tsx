import { useMemo } from 'react';

const PETALS = ['🌸', '🌺', '✨', '🌸', '💕', '🌸', '⭐', '🌸'];

interface Petal {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
}

export function FloatingPetals() {
  const petals: Petal[] = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        emoji: PETALS[i % PETALS.length],
        left: Math.random() * 100,
        size: 14 + Math.random() * 14,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 10,
        swayDuration: 2 + Math.random() * 3,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-float-down"
          style={{
            left: `${petal.left}%`,
            top: '-40px',
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            opacity: 0.6,
          }}
        >
          <div
            style={{
              animation: `floatSide ${petal.swayDuration}s ease-in-out infinite`,
            }}
          >
            {petal.emoji}
          </div>
        </div>
      ))}
    </div>
  );
}
