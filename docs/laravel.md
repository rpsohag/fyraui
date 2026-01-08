# Laravel Guide for FyraUI

Learn how to use FyraUI components in your Laravel applications.

## Installation

```bash
composer require fyraui/laravel
```

## Setup

The package will automatically register its service provider. If you're using Laravel < 5.5, you'll need to manually register the service provider in your `config/app.php`:

```php
'providers' => [
    // ...
    FyraUI\Laravel\FyraUIServiceProvider::class,
],
```

## Publishing Assets

To publish the Blade components and CSS:

```bash
php artisan vendor:publish --provider="FyraUI\Laravel\FyraUIServiceProvider"
```

This will publish the components to `resources/views/vendor/fyraui/components`.

## Using Components

### Button

```blade
{{-- Basic usage --}}
<x-fyraui::button variant="primary" size="md">
    Submit
</x-fyraui::button>

{{-- With href attribute (renders as anchor tag) --}}
<x-fyraui::button variant="secondary" size="sm" href="/dashboard">
    Dashboard
</x-fyraui::button>

{{-- Disabled button --}}
<x-fyraui::button variant="outline" size="lg" :disabled="true">
    Disabled
</x-fyraui::button>
```

### Available Attributes

#### Button Attributes
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost' | 'link'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `disabled`: `boolean` (default: `false`)
- `type`: `'button' | 'submit' | 'reset'` (default: `'button'`)
- `href`: `string`
- `class`: `string` (additional CSS classes)

## Including CSS

Include the compiled CSS in your layout file:

```html
<link rel="stylesheet" href="{{ asset('vendor/fyraui/css/fyraui.css') }}">
```

Or if you're using Laravel Mix or Vite, you can import it in your JavaScript:

```js
import 'node_modules/@fyraui/laravel/dist/fyraui.css';
```

## Customization

You can customize the components by copying them to your own views directory and modifying them:

```bash
php artisan vendor:publish --tag=fyraui-views
```

## Theming

FyraUI uses Tailwind CSS for styling. You can customize the appearance by extending your Tailwind config or by adding custom CSS classes via the `class` attribute.

## Best Practices

1. Publish the assets to customize components if needed
2. Use the appropriate variant and size for your UI context
3. Leverage Laravel's component slot system for dynamic content