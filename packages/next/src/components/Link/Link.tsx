import React from 'react';
import NextLink from 'next/link';
import { cn, ButtonProps } from '@fyraui/core';

interface NextLinkProps extends ButtonProps {
  children: React.ReactNode;
  href: string;
  as?: string;
  locale?: string | false;
  prefetch?: boolean;
  legacyBehavior?: boolean;
  passHref?: boolean;
  scroll?: boolean;
  replace?: boolean;
  shallow?: boolean;
}

const Link = React.forwardRef<HTMLAnchorElement, NextLinkProps>(
  ({
    variant = 'link',
    size = 'md',
    className,
    children,
    href,
    as,
    locale,
    prefetch,
    legacyBehavior,
    passHref = true,
    scroll = true,
    replace,
    shallow,
    ...props
  }: React.PropsWithChildren<NextLinkProps>, ref: React.Ref<HTMLAnchorElement>) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
    
    const variantClasses: Record<'primary' | 'secondary' | 'outline' | 'ghost' | 'link', string> = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
      secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus-visible:ring-secondary-500',
      outline: 'border border-primary-500 bg-transparent text-primary-700 hover:bg-primary-50 focus-visible:ring-primary-500',
      ghost: 'hover:bg-secondary-100 text-secondary-700 focus-visible:ring-secondary-500',
      link: 'text-primary-600 underline-offset-4 hover:underline focus-visible:ring-primary-500',
    };
    
    const sizeClasses = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-10 px-4 py-2 text-base',
      lg: 'h-12 px-6 text-lg',
    };
    
    const classes = cn(
      baseClasses,
      variantClasses[variant as 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'],
      sizeClasses[size as 'sm' | 'md' | 'lg'],
      className
    );
    
    return (
      <NextLink
        href={href}
        as={as}
        locale={locale}
        prefetch={prefetch}
        legacyBehavior={legacyBehavior}
        passHref={passHref}
        scroll={scroll}
        replace={replace}
        shallow={shallow}
      >
        <a
          ref={ref}
          className={classes}
          {...props}
        >
          {children}
        </a>
      </NextLink>
    );
  }
);

Link.displayName = 'FyraUILink';

export { Link };
export type { NextLinkProps };