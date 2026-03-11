import React from 'react';
import './ProgressBar.scss';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="progress" role="progressbar" aria-valuenow={current} aria-valuemax={total}>
      <div className="progress__track">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress__label">{current} of {total}</span>
    </div>
  );
};
