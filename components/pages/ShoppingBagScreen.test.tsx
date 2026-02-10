import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi, describe, it, expect } from 'vitest';
import ShoppingBagScreen from './ShoppingBagScreen';

// Mock scrollTo since it's not implemented in jsdom
window.scrollTo = vi.fn();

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
  it('renders accessible back and favorite buttons', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    // These should fail initially as aria-labels are missing
    const backButton = screen.getByLabelText('Go back');
    const favoriteButton = screen.getByLabelText('Add to favorites');

    expect(backButton).toBeInTheDocument();
    expect(favoriteButton).toBeInTheDocument();
  });

  it('navigates back when back button is clicked', () => {
    render(
      <MemoryRouter>
        <ShoppingBagScreen />
      </MemoryRouter>
    );

    const backButton = screen.getByLabelText('Go back');
    fireEvent.click(backButton);

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});
