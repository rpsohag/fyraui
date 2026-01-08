<script lang="ts">
  import { cn } from '@fyraui/core';
  import type { ButtonProps } from '@fyraui/core';

  export interface SvelteButtonProps extends ButtonProps {
    type?: 'button' | 'submit' | 'reset';
    href?: string;
  }

  export let variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let disabled = false;
  export let className: string = '';
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let href: string = '';
  export let children: any;

  let isLink = $derived(!!href && !disabled);

  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

  const variantClasses: Record<string, string> = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
    secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus-visible:ring-secondary-500',
    outline: 'border border-primary-500 bg-transparent text-primary-700 hover:bg-primary-50 focus-visible:ring-primary-500',
    ghost: 'hover:bg-secondary-100 text-secondary-700 focus-visible:ring-secondary-500',
    link: 'text-primary-600 underline-offset-4 hover:underline focus-visible:ring-primary-500',
  };

  const sizeClasses: Record<string, string> = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 py-2 text-base',
    lg: 'h-12 px-6 text-lg',
  };

  const buttonClasses = $derived(
    cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      disabled ? 'opacity-50 pointer-events-none' : '',
      className
    )
  );

  function handleClick() {
    if (!disabled) {
      // Dispatch a custom event that can be listened to
      dispatch('click');
    }
  }

  const dispatch = createEventDispatcher();
  import { createEventDispatcher } from 'svelte';
</script>

{#if isLink}
  <a
    href={href}
    class={buttonClasses}
    on:click={handleClick}
    {...$$restProps}
  >
    <slot />
  </a>
{:else}
  <button
    type={type}
    class={buttonClasses}
    disabled={disabled}
    on:click={handleClick}
    {...$$restProps}
  >
    <slot />
  </button>
{/if}