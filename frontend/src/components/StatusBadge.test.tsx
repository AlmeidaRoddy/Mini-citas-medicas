import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  it('renders pendiente status correctly', () => {
    render(<StatusBadge status="pendiente" />);
    expect(screen.getByText('Pendiente')).toBeDefined();
    expect(document.querySelector('.status-badge')).toHaveClass('status-pending');
  });

  it('renders confirmada status correctly', () => {
    render(<StatusBadge status="confirmada" />);
    expect(screen.getByText('Confirmada')).toBeDefined();
    expect(document.querySelector('.status-badge')).toHaveClass('status-confirmed');
  });

  it('renders cancelada status correctly', () => {
    render(<StatusBadge status="cancelada" />);
    expect(screen.getByText('Cancelada')).toBeDefined();
    expect(document.querySelector('.status-badge')).toHaveClass('status-cancelled');
  });
});
