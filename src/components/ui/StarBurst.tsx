import { useEffect, useState } from 'react';

interface StarBurstProps {
  count: number; // 0, 1, 2, or 3
  animate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'text-xl',
  md: 'text-3xl',
  lg: 'text-5xl',
};

const delays = ['delay-0', 'delay-75', 'delay-150'];

export function StarBurst({ count, animate = false, size = 'md' }: StarBurstProps) {
  const [visible, setVisible] = useState(!animate);

  useEffect(() => {
    if (animate) {
      setVisible(false);
      const timer = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, [animate, count]);

  return (
    <div className="flex gap-1 items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`
            ${sizeClasses[size]}
            ${visible && i < count ? '' : 'opacity-30 grayscale'}
            ${visible && animate && i < count ? `animate-star-pop ${delays[i]}` : ''}
            transition-all duration-300
          `}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}

interface KittyPointsBadgeProps {
  points: number;
  animate?: boolean;
}

export function KittyPointsBadge({ points, animate = false }: KittyPointsBadgeProps) {
  return (
    <div className={`
      inline-flex items-center gap-1.5 bg-[#FFD700] text-[#5C2F47]
      font-black rounded-full px-4 py-1.5 shadow-md text-sm
      ${animate ? 'animate-star-pop' : ''}
    `}>
      <span>🎀</span>
      <span>+{points} pts</span>
    </div>
  );
}
