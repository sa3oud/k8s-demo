import React from 'react';
import './Button.scss';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sage' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary', size = 'md', isLoading = false,
  leftIcon, rightIcon, fullWidth = false,
  children, disabled, className = '', ...props
}) => {
  const classes = [
    'ds-button', `ds-button--${variant}`, `ds-button--${size}`,
    fullWidth ? 'ds-button--full-width' : '',
    isLoading ? 'ds-button--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} disabled={disabled || isLoading} aria-busy={isLoading} {...props}>
      {isLoading && <span className="ds-button__spinner" aria-hidden="true" />}
      {!isLoading && leftIcon && <span className="ds-button__icon ds-button__icon--left">{leftIcon}</span>}
      <span className="ds-button__label">{children}</span>
      {!isLoading && rightIcon && <span className="ds-button__icon ds-button__icon--right">{rightIcon}</span>}
    </button>
  );
};
