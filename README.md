# FyraUI

A multi-framework component library built with Tailwind CSS that works seamlessly with React, Next.js, Vue, Svelte, and Laravel.

## Features

- **Multi-framework support**: Works with React, Next.js, Vue, Svelte, and Laravel
- **Tailwind CSS v4 integration**: Built with Tailwind CSS v4 for styling
- **Lightweight**: Only install components relevant to your framework
- **TypeScript support**: Full TypeScript support across all frameworks
- **Accessible**: All components follow accessibility best practices
- **Customizable**: Easy to customize with Tailwind CSS

## Installation

Install the package specific to your framework:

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
npm install @fyraui/next
# Note: Also install the base React package
npm install @fyraui/react
```

### Laravel
```bash
composer require fyraui/laravel
```

## Usage

### React

```jsx
import { Button } from '@fyraui/react';
import '@fyraui/react/dist/style.css'; // Import the CSS

function App() {
  return (
    <div>
      <Button variant="primary" size="md">
        Click me
      </Button>
    </div>
  );
}
```

### Vue

```vue
<template>
  <div>
    <Button variant="primary" size="md">
      Click me
    </Button>
  </div>
</template>

<script>
import { Button } from '@fyraui/vue';
import '@fyraui/vue/dist/style.css'; // Import the CSS

export default {
  components: {
    Button
  }
}
</script>
```

### Svelte

```svelte
<script>
  import { Button } from '@fyraui/svelte';
  import '@fyraui/svelte/dist/style.css'; // Import the CSS
</script>

<Button variant="primary" size="md">
  Click me
</Button>
```

### Next.js

```jsx
import { Link } from '@fyraui/next';
import '@fyraui/next/dist/style.css'; // Import the CSS

export default function Home() {
  return (
    <div>
      <Link href="/about" variant="primary">
        About Page
      </Link>
    </div>
  );
}
```

### Laravel

In your Blade templates:

```blade
<x-fyraui::button variant="primary" size="md">
    Click me
</x-fyraui::button>
```

Publish the assets in your Laravel app:

```bash
php artisan vendor:publish --provider="FyraUI\Laravel\FyraUIServiceProvider"
```

Then include the CSS in your layout:

```html
<link rel="stylesheet" href="{{ asset('vendor/fyraui/css/fyraui.css') }}">
```

## Available Components

- Button
- Card
- Input
- Modal
- Dropdown
- More coming soon...

## Contributing

We welcome contributions! Please see our [contributing guide](./CONTRIBUTING.md) for more details.

## License

MIT