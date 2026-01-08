# Vue Guide for FyraUI

Learn how to use FyraUI components in your Vue 3 applications.

## Installation

```bash
npm install @fyraui/vue
```

## Setup

Import the CSS in your main application file (e.g., `src/main.js`):

```js
import '@fyraui/vue/dist/style.css';
```

## Using Components

### Button

```vue
<template>
  <div>
    <Button variant="primary" size="md">
      Primary Button
    </Button>
    
    <Button variant="secondary" size="sm">
      Secondary Button
    </Button>
    
    <Button variant="outline" size="lg" :disabled="true">
      Disabled Button
    </Button>
  </div>
</template>

<script setup>
import { Button } from '@fyraui/vue';
</script>
```

### Using with Options API

```vue
<template>
  <div>
    <Button variant="primary">Primary Button</Button>
  </div>
</template>

<script>
import { Button } from '@fyraui/vue';

export default {
  components: {
    Button
  }
}
</script>
```

### Available Props

#### Button Props
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'link'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `disabled`: `boolean` (default: `false`)
- `type`: `'button' | 'submit' | 'reset'` (default: `'button'`)
- `href`: `string`

## Slots

Most components support default slots for content:

```vue
<Button variant="primary">
  <span>Custom Content</span>
</Button>
```

## Theming

FyraUI uses Tailwind CSS for styling. You can customize the appearance by extending your Tailwind config or by adding custom CSS classes via the `class` attribute.

## Best Practices

1. Always include the CSS import to ensure components are styled correctly
2. Use the Composition API with `<script setup>` for cleaner code
3. Leverage Vue's reactivity system with component props