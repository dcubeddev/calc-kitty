import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glowing?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', glowing = false, onClick }: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-3xl shadow-lg border-2 border-[#FFD6DF] p-6
        ${glowing ? 'animate-pulse-glow' : ''}
        ${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform duration-200' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
