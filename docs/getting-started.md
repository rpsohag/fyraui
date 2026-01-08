# Getting Started with FyraUI

FyraUI is a multi-framework component library that works with React, Next.js, Vue, Svelte, and Laravel. Built with Tailwind CSS v4 for consistent styling across all frameworks, this guide will help you get started with FyraUI in your project.

## Quick Start

Choose the package that matches your framework:

- For React projects: `@fyraui/react`
- For Vue projects: `@fyraui/vue`
- For Svelte projects: `@fyraui/svelte`
- For Next.js projects: `@fyraui/next` (requires `@fyraui/react`)
- For Laravel projects: `fyraui/laravel`

Each package includes only the components and utilities needed for that specific framework, keeping your bundle size small.

## Installation

### React
```bash
npm install @fyraui/react
```

### Vue
```bash
npm install @fyraui/vue
```

### Svelte
```bash
npm install @fyraui/svelte
```

### Next.js
```bash
npm install @fyraui/next @fyraui/react
```

### Laravel
```bash
composer require fyraui/laravel
```

## Basic Usage

After installation, import the component and its associated CSS:

### React
```jsx
import { Button } from '@fyraui/react';
import '@fyraui/react/dist/style.css';

function MyComponent() {
  return <Button variant="primary">Click me</Button>;
}
```

### Vue
```vue
<template>
  <Button variant="primary">Click me</Button>
</template>

<script>
import { Button } from '@fyraui/vue';
import '@fyraui/vue/dist/style.css';

export default {
  components: { Button }
}
</script>
```

### Svelte
```svelte
<script>
  import { Button } from '@fyraui/svelte';
  import '@fyraui/svelte/dist/style.css';
</script>

<Button variant="primary">Click me</Button>
```

### Laravel
```blade
<x-fyraui::button variant="primary">Click me</x-fyraui::button>
```

## Next Steps

- Check out the framework-specific guides
- Explore available components
- Learn about customization options