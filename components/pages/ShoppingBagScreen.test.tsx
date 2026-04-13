import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ShoppingBagScreen from './ShoppingBagScreen';

// Mock scrollTo since it's not implemented in jsdom
window.scrollTo = vi.fn();

describe('ShoppingBagScreen', () => {
  it('has accessible buttons in the top action bar', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // Update to look for HUMAN READABLE labels, not just the icon ligature
    expect(screen.getByRole('button', { name: /^Go back$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Add to favorites$/i })).toBeInTheDocument();
  });
});
