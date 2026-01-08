import React from 'react';
import { cn } from '@fyraui/core';
import { ButtonProps } from '@fyraui/core';

interface ReactButtonProps extends ButtonProps {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ReactButtonProps>(
  ({ variant = 'primary', size = 'md', disabled = false, className, children, type = 'button', href, onClick, ...props }: React.PropsWithChildren<ReactButtonProps>, ref: React.Ref<HTMLButtonElement | HTMLAnchorElement>) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
    
    const variantClasses: Record<'primary' | 'secondary' | 'outline' | 'ghost' | 'link', string> = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
      secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus-visible:ring-secondary-500',
      outline: 'border border-primary-500 bg-transparent text-primary-700 hover:bg-primary-50 focus-visible:ring-primary-500',
      ghost: 'hover:bg-secondary-100 text-secondary-700 focus-visible:ring-secondary-500',
      link: 'text-primary-600 underline-offset-4 hover:underline focus-visible:ring-primary-500',
    };
    
    const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-10 px-4 py-2 text-base',
      lg: 'h-12 px-6 text-lg',
    };
    
    const disabledClass = disabled ? 'opacity-50 pointer-events-none' : '';
    
    const classes = cn(
      baseClasses,
      variantClasses[variant as 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'],
      sizeClasses[size as 'sm' | 'md' | 'lg'],
      disabledClass,
      className
    );
    
    if (href && !disabled) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...props}
        >
          {children}
        </a>
      );
    }
    
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'FyraUIButton';

export { Button };
export type { ReactButtonProps };