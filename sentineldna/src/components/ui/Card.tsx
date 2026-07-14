import React from 'react';
import { cn } from '../../lib/utils';
import './Card.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: 'cyan' | 'emerald' | 'none';
}

export function Card({ className, glow = 'none', children, ...props }: CardProps) {
  return (
    <div 
      className={cn(
        'glass-panel', 
        glow === 'cyan' && 'card-glow-cyan',
        glow === 'emerald' && 'card-glow-emerald',
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}
