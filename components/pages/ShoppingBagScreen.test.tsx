import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShoppingBagScreen from './ShoppingBagScreen';
import { MemoryRouter } from 'react-router-dom';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ShoppingBagScreen', () => {
  it('renders "Go back" button with correct aria-label and navigates back on click', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // This should fail initially because aria-label is missing
    const backButton = screen.getByLabelText('Go back');
    expect(backButton).toBeInTheDocument();

    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('renders "Add to favorites" button with correct aria-label', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // This should fail initially because aria-label is missing
    const favoriteButton = screen.getByLabelText('Add to favorites');
    expect(favoriteButton).toBeInTheDocument();
  });
});
