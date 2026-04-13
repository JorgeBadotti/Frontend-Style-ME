import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import ShoppingBagScreen from './ShoppingBagScreen';
import { BrowserRouter } from 'react-router-dom';

// Mock scrollTo since it's not implemented in jsdom
window.scrollTo = vi.fn();

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ShoppingBagScreen Component', () => {
  it('renders correctly and has accessible buttons', () => {
    render(
      <BrowserRouter>
        <ShoppingBagScreen />
      </BrowserRouter>
    );

    // Check for "Your Bag" title
    expect(screen.getByText('Your Bag')).toBeInTheDocument();

    // Check for Top Action Bar buttons
    const backButton = screen.getByLabelText('Go back');
    expect(backButton).toBeInTheDocument();

    const favoriteButton = screen.getByLabelText('Add to favorites');
    expect(favoriteButton).toBeInTheDocument();

    // Check click interaction on back button
    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith(-1);

    // Check for Remove buttons with specific aria-labels
    // We expect at least one item from mock data
    const removeButtons = screen.getAllByLabelText(/Remove .* from bag/i);
    expect(removeButtons.length).toBeGreaterThan(0);
  });
});
