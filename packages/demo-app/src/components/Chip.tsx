import React from 'react';
import './Chip.scss';

interface ChipProps {
  label: string;
  glyph?: string;
  active?: boolean;
  onClick: () => void;
}

export const Chip: React.FC<ChipProps> = ({ label, glyph, active = false, onClick }) => (
  <button
    className={`chip ${active ? 'chip--active' : ''}`}
    onClick={onClick}
    type="button"
    aria-pressed={active}
  >
    {glyph && <span className="chip__glyph" aria-hidden="true">{glyph}</span>}
    <span>{label}</span>
  </button>
);
