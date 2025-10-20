/**
 * @utility cn
 * @summary Utility for merging Tailwind CSS classes
 * @category styling
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
