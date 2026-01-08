@props([
    'variant' => 'primary',
    'size' => 'md',
    'disabled' => false,
    'type' => 'button',
    'href' => null,
])

@php
$baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

$variantClasses = [
    'primary' => 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
    'secondary' => 'bg-secondary-600 text-white hover:bg-secondary-700 focus-visible:ring-secondary-500',
    'outline' => 'border border-primary-500 bg-transparent text-primary-700 hover:bg-primary-50 focus-visible:ring-primary-500',
    'ghost' => 'hover:bg-secondary-100 text-secondary-700 focus-visible:ring-secondary-500',
    'link' => 'text-primary-600 underline-offset-4 hover:underline focus-visible:ring-primary-500',
];

$sizeClasses = [
    'sm' => 'h-9 px-3 text-sm',
    'md' => 'h-10 px-4 py-2 text-base',
    'lg' => 'h-12 px-6 text-lg',
];

$disabledClass = $disabled ? 'opacity-50 pointer-events-none' : '';

$classes = implode(' ', array_filter([
    $baseClasses,
    $variantClasses[$variant],
    $sizeClasses[$size],
    $disabledClass,
    $attributes->get('class')
]));
@endphp

@if($href && !$disabled)
    <a {{ $attributes->except('class')->merge(['class' => $classes, 'href' => $href]) }}>
        {{ $slot }}
    </a>
@else
    <button {{ $attributes->except('class')->merge(['class' => $classes, 'type' => $type, 'disabled' => $disabled]) }}>
        {{ $slot }}
    </button>
@endif