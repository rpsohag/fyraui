import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Link } from '../Link/Link';

// Mock next/link since we're testing in a Node environment
jest.mock('next/link', () => {
  return ({ children, ...props }: any) => {
    return React.createElement('a', props, children);
  };
});

describe('Link', () => {
  it('renders correctly with default props', () => {
    render(<Link href="/test">Test Link</Link>);
    const link = screen.getByRole('link', { name: /test link/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/test');
  });

  it('renders with different variants', () => {
    render(<Link href="/test" variant="secondary">Secondary Link</Link>);
    const link = screen.getByRole('link', { name: /secondary link/i });
    expect(link).toHaveClass('bg-secondary-600');
  });

  it('renders with different sizes', () => {
    render(<Link href="/test" size="lg">Large Link</Link>);
    const link = screen.getByRole('link', { name: /large link/i });
    expect(link).toHaveClass('h-12');
  });

  it('applies custom className', () => {
    render(
      <Link href="/test" className="custom-class">
        Custom Link
      </Link>
    );
    const link = screen.getByRole('link', { name: /custom link/i });
    expect(link).toHaveClass('custom-class');
  });
});