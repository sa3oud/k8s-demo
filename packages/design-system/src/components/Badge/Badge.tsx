import React from 'react';
import './Badge.scss';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default', size = 'md', dot = false, children, className = '',
}) => {
  const classes = ['ds-badge', `ds-badge--${variant}`, `ds-badge--${size}`, className]
    .filter(Boolean).join(' ');
  return (
    <span className={classes}>
      {dot && <span className="ds-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
};
