/**
 * @component Card
 * @summary Card container component
 * @domain core
 * @type ui-component
 * @category display
 */

import { ReactNode } from 'react';
import { cn } from '@/core/utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'small' | 'medium' | 'large';
}

const paddingClasses = {
  none: '',
  small: 'p-4',
  medium: 'p-6',
  large: 'p-8',
};

export const Card = ({ children, className, padding = 'medium' }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow-md border border-gray-200',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
};
