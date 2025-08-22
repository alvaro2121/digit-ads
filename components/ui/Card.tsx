import React from 'react';
import { clsx } from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  hover?: boolean;
}

export function Card({
  children,
  variant = 'default',
  hover = true,
  className,
  ...props
}: CardProps) {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300';
  
  const variants = {
    default: 'bg-dark-900 border border-dark-800',
    glass: 'glass',
    gradient: 'gradient-border',
  };
  
  const hoverClasses = hover ? 'hover:scale-[1.02] hover:shadow-2xl' : '';
  
  const classes = clsx(
    baseClasses,
    variants[variant],
    hoverClasses,
    className
  );
  
  if (variant === 'gradient') {
    return (
      <div className={classes} {...props}>
        <div className="bg-dark-900 rounded-lg p-6">
          {children}
        </div>
      </div>
    );
  }
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
