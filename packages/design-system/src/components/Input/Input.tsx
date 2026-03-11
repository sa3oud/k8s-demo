import React from 'react';
import './Input.scss';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: InputSize;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label, helperText, error, size = 'md',
  leftAddon, rightAddon, fullWidth = false, id, className = '', ...props
}) => {
  const inputId = id ?? `ds-input-${Math.random().toString(36).slice(2, 9)}`;
  const hasError = Boolean(error);
  const wrapperClasses = ['ds-input-wrapper', fullWidth ? 'ds-input-wrapper--full-width' : ''].filter(Boolean).join(' ');
  const inputClasses = [
    'ds-input', `ds-input--${size}`,
    hasError ? 'ds-input--error' : '',
    leftAddon ? 'ds-input--has-left' : '',
    rightAddon ? 'ds-input--has-right' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClasses}>
      {label && <label className="ds-input-label" htmlFor={inputId}>{label}</label>}
      <div className="ds-input-field">
        {leftAddon && <span className="ds-input-addon ds-input-addon--left">{leftAddon}</span>}
        <input id={inputId} className={inputClasses} aria-invalid={hasError}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props} />
        {rightAddon && <span className="ds-input-addon ds-input-addon--right">{rightAddon}</span>}
      </div>
      {error && <span id={`${inputId}-error`} className="ds-input-message ds-input-message--error" role="alert">{error}</span>}
      {!error && helperText && <span id={`${inputId}-helper`} className="ds-input-message">{helperText}</span>}
    </div>
  );
};
