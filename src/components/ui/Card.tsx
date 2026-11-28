import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`glass-panel p-5 md:p-6 transition-all duration-300 hover:border-matrix-primary/30 hover:shadow-matrix-primary/5 hover:shadow-xl ${className}`}>
      {children}
    </div>
  );
};