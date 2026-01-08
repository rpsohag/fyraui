<template>
  <component
    :is="tag"
    :href="tag === 'a' ? href : undefined"
    :type="tag === 'button' ? type : undefined"
    :disabled="tag === 'button' && disabled"
    :class="buttonClasses"
    @click="handleClick"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@fyraui/core';
import { ButtonProps } from '@fyraui/core';

export interface VueButtonProps extends ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  href?: string;
}

const props = withDefaults(defineProps<VueButtonProps>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
});

const emit = defineEmits<{
  (e: 'click'): void;
}>();

const tag = computed(() => {
  return props.href && !props.disabled ? 'a' : 'button';
});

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

const buttonClasses = computed(() => {
  return cn(
    baseClasses,
    variantClasses[props.variant || 'primary'],
    sizeClasses[props.size || 'md'],
    props.disabled ? 'opacity-50 pointer-events-none' : '',
    props.className
  );
});

const handleClick = () => {
  if (!props.disabled) {
    emit('click');
  }
};
</script>

<style scoped>
/* Component-specific styles can go here if needed */
</style>