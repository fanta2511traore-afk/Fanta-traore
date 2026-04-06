import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return <div className={`rounded-xl border bg-white p-4 shadow-sm ${className}`.trim()}>{children}</div>;
}

export function CardHeader({ children, className = '' }: CardProps) {
  return <div className={`mb-4 ${className}`.trim()}>{children}</div>;
}

export function CardTitle({ children, className = '' }: CardProps) {
  return <h2 className={`text-xl font-semibold ${className}`.trim()}>{children}</h2>;
}

export function CardContent({ children, className = '' }: CardProps) {
  return <div className={`space-y-4 ${className}`.trim()}>{children}</div>;
}
