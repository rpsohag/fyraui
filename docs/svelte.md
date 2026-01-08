# Svelte Guide for FyraUI

Learn how to use FyraUI components in your Svelte applications.

## Installation

```bash
npm install @fyraui/svelte
```

## Setup

Import the CSS in your main layout or application file (e.g., `src/app.html` or in a top-level component):

```svelte
<script>
  import '@fyraui/svelte/dist/style.css';
</script>
```

## Using Components

### Button

```svelte
<script>
  import { Button } from '@fyraui/svelte';
  
  let isDisabled = false;
  
  function handleClick() {
    console.log('Button clicked!');
  }
</script>

<div>
  <Button variant="primary" size="md" on:click={handleClick}>
    Primary Button
  </Button>
  
  <Button variant="secondary" size="sm">
    Secondary Button
  </Button>
  
  <Button variant="outline" size="lg" {disabled: isDisabled}>
    Dynamic Button
  </Button>
</div>
```

### Available Props

#### Button Props
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'link'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `disabled`: `boolean` (default: `false`)
- `type`: `'button' | 'submit' | 'reset'` (default: `'button'`)
- `href`: `string`

## Slots

Components support default slots for content:

```svelte
<Button variant="primary">
  <span>Custom Content</span>
</Button>
```

## Events

Components dispatch standard DOM events that you can listen to:

```svelte
<Button on:click={() => alert('Clicked!')}>
  Alert Button
</Button>
```

## Theming

FyraUI uses Tailwind CSS for styling. You can customize the appearance by extending your Tailwind config or by adding custom CSS classes via the `class` attribute.

## Best Practices

1. Always include the CSS import to ensure components are styled correctly
2. Use Svelte's reactive assignments (`$:`) when updating component state
3. Leverage Svelte's event forwarding for better component composition