import React from 'react';
import { cn } from '../../lib/utils';
import './Badge.css';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'trusted' | 'warning' | 'suspicious' | 'critical' | 'neutral';
}

export function Badge({ className, variant = 'neutral', children, ...props }: BadgeProps) {
  return (
    <span 
      className={cn(
        'badge',
        `badge-${variant}`,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
