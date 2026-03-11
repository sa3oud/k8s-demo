import React from 'react';
import './Chip.scss';

export type ChipVariant = 'default' | 'romantic' | 'collab' | 'tandem' | 'gold';

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  glyph?: string;
  onRemove?: () => void;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label, variant = 'default', glyph, onRemove, onClick, active = false, className = '',
}) => {
  const classes = [
    'ds-chip',
    `ds-chip--${variant}`,
    active ? 'ds-chip--active' : '',
    onClick ? 'ds-chip--clickable' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {glyph && <span className="ds-chip__glyph" aria-hidden="true">{glyph}</span>}
      <span className="ds-chip__label">{label}</span>
      {onRemove && (
        <button className="ds-chip__remove" onClick={e => { e.stopPropagation(); onRemove(); }} aria-label={`Remove ${label}`}>
          ✕
        </button>
      )}
    </span>
  );
};
