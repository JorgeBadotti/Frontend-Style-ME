import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import ShoppingBagScreen from './ShoppingBagScreen';

describe('ShoppingBagScreen', () => {
  it('renders accessible buttons in the top action bar', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // Should find the back button by its accessible name (aria-label)
    const backButton = screen.getByRole('button', { name: /go back/i });
    expect(backButton).toBeInTheDocument();

    // Should find the favorite button by its accessible name (aria-label)
    const favoriteButton = screen.getByRole('button', { name: /view wishlist/i });
    expect(favoriteButton).toBeInTheDocument();
  });
});
