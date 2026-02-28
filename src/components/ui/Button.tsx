import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const variantClasses = {
  primary: 'bg-[#FF91A4] hover:bg-[#FF6B8A] text-white shadow-md hover:shadow-lg border-b-4 border-[#E8607A] hover:border-[#C94E66] active:border-b-0 active:translate-y-0.5',
  secondary: 'bg-white hover:bg-[#FFF0F3] text-[#5C2F47] shadow-md hover:shadow-lg border-2 border-[#FF91A4] hover:border-[#FF6B8A]',
  ghost: 'bg-transparent hover:bg-[#FFF0F3] text-[#5C2F47]',
  danger: 'bg-[#FF6B8A] hover:bg-[#FF4D6D] text-white shadow-md',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm rounded-xl',
  md: 'px-5 py-2.5 text-base rounded-2xl',
  lg: 'px-8 py-3.5 text-lg rounded-2xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-bold font-[Nunito] transition-all duration-150 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
