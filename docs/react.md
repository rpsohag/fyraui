# React Guide for FyraUI

Learn how to use FyraUI components in your React applications.

## Installation

```bash
npm install @fyraui/react
```

## Setup

Import the CSS in your main application file (e.g., `src/index.js` or `src/App.js`):

```jsx
import '@fyraui/react/dist/style.css';
```

## Using Components

### Button

```jsx
import { Button } from '@fyraui/react';

function MyComponent() {
  return (
    <div>
      <Button variant="primary" size="md">
        Primary Button
      </Button>
      
      <Button variant="secondary" size="sm">
        Secondary Button
      </Button>
      
      <Button variant="outline" size="lg" disabled>
        Disabled Button
      </Button>
    </div>
  );
}
```

### Available Props

#### Button Props
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'link'`
- `size`: `'sm' | 'md' | 'lg'`
- `disabled`: `boolean`
- `className`: `string`
- `children`: `ReactNode`
- `type`: `'button' | 'submit' | 'reset'`
- `href`: `string` (for link-style buttons)
- `onClick`: `() => void`

## Theming

FyraUI uses Tailwind CSS for styling. You can customize the appearance by extending your Tailwind config or by adding custom CSS classes via the `className` prop.

## Best Practices

1. Always include the CSS import to ensure components are styled correctly
2. Use semantic HTML attributes appropriately
3. Provide proper ARIA labels for accessibility