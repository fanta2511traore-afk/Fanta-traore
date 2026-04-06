import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'secondary';
  className?: string;
}

const badgeStyles: Record<string, string> = {
  default: 'inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700',
  secondary: 'inline-flex items-center rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return <span className={`${badgeStyles[variant]} ${className}`.trim()}>{children}</span>;
}
