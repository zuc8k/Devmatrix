import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  className?: string;
}

export const Badge = ({ children, variant = 'outline', className = '' }: BadgeProps) => {
  const variants = {
    primary: 'bg-matrix-primary/10 text-matrix-primary border-matrix-primary/20',
    secondary: 'bg-matrix-secondary/10 text-matrix-secondary border-matrix-secondary/20',
    accent: 'bg-matrix-accent/10 text-matrix-accent border-matrix-accent/20',
    outline: 'bg-transparent text-matrix-muted border-matrix-border',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};