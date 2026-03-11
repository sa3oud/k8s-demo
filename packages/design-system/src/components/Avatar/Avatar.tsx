import React from 'react';
import './Avatar.scss';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarVariant = 'default' | 'romantic' | 'collab' | 'tandem';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: AvatarSize;
  variant?: AvatarVariant;
  glyph?: string;
  className?: string;
}

const getInitials = (name: string) =>
  name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

export const Avatar: React.FC<AvatarProps> = ({
  src, name = '', size = 'md', variant = 'default', glyph, className = '',
}) => {
  const classes = [
    'ds-avatar',
    `ds-avatar--${size}`,
    `ds-avatar--${variant}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} aria-label={name}>
      {src ? (
        <img src={src} alt={name} className="ds-avatar__img" />
      ) : (
        <span className="ds-avatar__initials">{glyph ?? getInitials(name)}</span>
      )}
    </div>
  );
};
