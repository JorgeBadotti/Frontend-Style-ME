import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ShoppingBagScreen from './ShoppingBagScreen';
import React from 'react';

// Mock useNavigate
const navigateMock = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe('ShoppingBagScreen', () => {
  it('renders correctly', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );
    expect(screen.getByText('Your Bag')).toBeInTheDocument();
  });

  it('has accessible top action buttons', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    const backButton = screen.getByLabelText('Go back');
    const favoriteButton = screen.getByLabelText('Add to favorites');

    expect(backButton).toBeInTheDocument();
    expect(favoriteButton).toBeInTheDocument();

    // Check click handler (navigate)
    fireEvent.click(backButton);
    expect(navigateMock).toHaveBeenCalledWith(-1);
  });

  it('shows loading state when finalizing selection', async () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    const finalizeButton = screen.getByText('Finalize Selection');
    expect(finalizeButton).toBeInTheDocument();

    fireEvent.click(finalizeButton);

    expect(screen.getByText('Processing...')).toBeInTheDocument();
    expect(finalizeButton).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(window.alert).toHaveBeenCalledWith('Selection finalized!');
    vi.useRealTimers();
  });
});
