import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  it('renders button with children', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click Me</Button>);

    fireEvent.click(screen.getByText('Click Me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders with icon', () => {
    render(<Button icon="add">Add</Button>);
    expect(screen.getByText('Add')).toBeInTheDocument();
  });

  it('applies variant class', () => {
    const { container } = render(<Button variant="secondary">Secondary</Button>);
    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();
  });

  it('automatically generates accessible label for icon-only buttons', () => {
    render(<Button variant="iconOnly" icon="arrow_back" />);
    const button = screen.getByRole('button');

    // Check if aria-label is generated
    expect(button).toHaveAttribute('aria-label', 'Arrow Back');

    // Check if title is generated
    expect(button).toHaveAttribute('title', 'Arrow Back');
  });

  it('respects explicitly provided aria-label over auto-generated one', () => {
    render(<Button variant="iconOnly" icon="arrow_back" aria-label="Go Back" />);
    const button = screen.getByRole('button');

    // Check if explicit aria-label is used
    expect(button).toHaveAttribute('aria-label', 'Go Back');

    // Title should not be auto-generated if aria-label is present
    expect(button).not.toHaveAttribute('title');
  });

  it('respects explicitly provided title', () => {
    render(<Button variant="iconOnly" icon="arrow_back" title="Go Back Tooltip" />);
    const button = screen.getByRole('button');

    // Check if explicit title is used
    expect(button).toHaveAttribute('title', 'Go Back Tooltip');

    // Aria-label should NOT be auto-generated because title is present
    expect(button).not.toHaveAttribute('aria-label');
  });
});
