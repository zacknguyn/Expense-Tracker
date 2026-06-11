import type { ButtonHTMLAttributes } from 'react';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'tangerine' | 'pink' | 'ghost' | 'white';
}

const variants: Record<string, string> = {
  tangerine: 'bg-tangerine text-pure-white',
  pink: 'bg-hot-pink text-pure-white',
  ghost: 'bg-transparent text-ink-black border border-stone/30',
  white: 'bg-surface text-ink-black',
};

export function PillButton({ variant = 'tangerine', className = '', children, ...props }: PillButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-[40px] px-6 py-3 text-[16px] font-bold font-sans-serif tracking-[-0.01em] transition-transform hover:scale-[1.02] active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
