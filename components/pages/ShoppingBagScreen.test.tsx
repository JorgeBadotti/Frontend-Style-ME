import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ShoppingBagScreen from './ShoppingBagScreen';
import { MemoryRouter } from 'react-router-dom';

describe('ShoppingBagScreen', () => {
  it('has accessible back button', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    const backButton = screen.getByLabelText('Go back');
    expect(backButton).toBeInTheDocument();
  });

  it('has accessible favorite button', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    const favoriteButton = screen.getByLabelText('Add to favorites');
    expect(favoriteButton).toBeInTheDocument();
  });

  it('has accessible remove buttons', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // We look for buttons that have "Remove" followed by item name in their accessible name
    // For now, let's just check if we can find buttons with "Remove" if we implement it that way.
    // Or if we keep the text "Remove", we should check if they are distinguishable.
    // Ideally: aria-label="Remove Classic Tote"

    // For the failing test, I'll search for one specific item removal button
    const removeButton = screen.getByLabelText('Remove Classic Tote');
    expect(removeButton).toBeInTheDocument();
  });
});
