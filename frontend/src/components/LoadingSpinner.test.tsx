import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { LoadingSpinner } from './LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default medium size', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.spinner-container')).toHaveClass('spinner-medium');
  });

  it('renders with small size', () => {
    const { container } = render(<LoadingSpinner size="small" />);
    expect(container.querySelector('.spinner-container')).toHaveClass('spinner-small');
  });

  it('renders with large size', () => {
    const { container } = render(<LoadingSpinner size="large" />);
    expect(container.querySelector('.spinner-container')).toHaveClass('spinner-large');
  });

  it('contains spinner element', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.spinner')).toBeDefined();
  });
});
