import { render, fireEvent } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import Button from '../Button/Button.svelte';

describe('Button', () => {
  it('renders correctly with default props', () => {
    const { getByText, container } = render(Button, { 
      props: { 
        children: 'Click me' 
      } 
    });
    
    expect(getByText('Click me')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('bg-primary-600');
  });

  it('renders with different variants', async () => {
    const { container } = render(Button, { 
      props: { 
        variant: 'secondary',
        children: 'Secondary' 
      } 
    });
    
    expect(container.firstChild).toHaveClass('bg-secondary-600');
  });

  it('renders with different sizes', async () => {
    const { container } = render(Button, { 
      props: { 
        size: 'lg',
        children: 'Large' 
      } 
    });
    
    expect(container.firstChild).toHaveClass('h-12');
  });

  it('applies disabled state', async () => {
    const { container } = render(Button, { 
      props: { 
        disabled: true,
        children: 'Disabled' 
      } 
    });
    
    const button = container.querySelector('button');
    expect(button).toBeDisabled();
    expect(container.firstChild).toHaveClass('opacity-50');
  });

  it('dispatches click event', async () => {
    const { container, component } = render(Button, { 
      props: { 
        children: 'Clickable' 
      } 
    });
    
    const button = container.querySelector('button') as HTMLButtonElement;
    const spy = vi.fn();
    component.$on('click', spy);
    
    await fireEvent.click(button);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('renders as a link when href is provided', async () => {
    const { container } = render(Button, { 
      props: { 
        href: '/test',
        children: 'Link' 
      } 
    });
    
    const link = container.querySelector('a');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/test');
  });
});