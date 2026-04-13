import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProfileScreen from './ProfileScreen';

// Mock scrollTo since it's not implemented in jsdom
window.scrollTo = vi.fn();

describe('ProfileScreen', () => {
  it('has accessible edit avatar button', () => {
    render(
      <MemoryRouter>
        <ProfileScreen />
      </MemoryRouter>
    );

    // This should fail initially because the button doesn't have an aria-label
    // The button has a "edit" icon, so we expect a label like "Edit avatar" or similar
    expect(screen.getByRole('button', { name: /edit avatar/i })).toBeInTheDocument();
  });
});
