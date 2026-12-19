import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  solid?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING = { none: '', sm: 'p-4', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' } as const;

export function Card({ hover, solid, padding = 'md', className, children, ...rest }: CardProps) {
  return (
    <div className={cn(solid ? 'card-solid' : 'card', hover && 'card-hover', PADDING[padding], className)} {...rest}>
      {children}
    </div>
  );
}
