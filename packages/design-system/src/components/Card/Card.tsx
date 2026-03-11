import React from 'react';
import './Card.scss';

export type CardVariant = 'default' | 'elevated' | 'romantic' | 'collab' | 'tandem';

export interface CardProps {
  variant?: CardVariant;
  glyph?: string;
  label?: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  glyph,
  label,
  onClick,
  className = '',
  children,
}) => {
  const classes = [
    'ds-card',
    `ds-card--${variant}`,
    onClick ? 'ds-card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {(glyph || label) && (
        <div className="ds-card__header">
          {glyph && <span className="ds-card__glyph" aria-hidden="true">{glyph}</span>}
          {label && <span className="ds-card__label">{label}</span>}
        </div>
      )}
      <div className="ds-card__body">{children}</div>
    </div>
  );
};
