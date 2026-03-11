import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Content</Card>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders glyph and label in header', () => {
    render(<Card glyph="◈" label="Allure">Content</Card>);
    expect(screen.getByText('◈')).toBeInTheDocument();
    expect(screen.getByText('Allure')).toBeInTheDocument();
  });

  it('is interactive when onClick passed', () => {
    const fn = vi.fn();
    render(<Card onClick={fn}>Click me</Card>);
    fireEvent.click(screen.getByRole('button'));
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('applies variant class', () => {
    const { container } = render(<Card variant="romantic">Content</Card>);
    expect(container.firstChild).toHaveClass('ds-card--romantic');
  });
});
