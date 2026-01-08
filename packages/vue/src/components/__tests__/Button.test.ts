import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import Button from '../Button/Button.vue';

describe('Button', () => {
  it('renders correctly with default props', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Click me' },
    });
    
    expect(wrapper.text()).toContain('Click me');
    expect(wrapper.classes()).toContain('bg-primary-600');
  });

  it('renders with different variants', async () => {
    const wrapper = mount(Button, {
      props: { variant: 'secondary' },
      slots: { default: 'Secondary' },
    });
    
    expect(wrapper.classes()).toContain('bg-secondary-600');
  });

  it('renders with different sizes', async () => {
    const wrapper = mount(Button, {
      props: { size: 'lg' },
      slots: { default: 'Large' },
    });
    
    expect(wrapper.classes()).toContain('h-12');
  });

  it('applies disabled state', async () => {
    const wrapper = mount(Button, {
      props: { disabled: true },
      slots: { default: 'Disabled' },
    });
    
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('opacity-50');
  });

  it('emits click event', async () => {
    const wrapper = mount(Button, {
      slots: { default: 'Clickable' },
    });
    
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('renders as a link when href is provided', async () => {
    const wrapper = mount(Button, {
      props: { href: '/test' },
      slots: { default: 'Link' },
    });
    
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/test');
  });
});