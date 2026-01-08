<?php

namespace FyraUI\Laravel;

use Illuminate\Support\ServiceProvider;

class FyraUIServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        // Load Blade components
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'fyraui');
        
        // Optionally publish views
        $this->publishes([
            __DIR__.'/../resources/views' => resource_path('views/vendor/fyraui'),
        ], 'fyraui-views');
        
        // Register custom Blade directives if needed
        // Blade::component('fyraui::button', Components\Button::class);
    }
}