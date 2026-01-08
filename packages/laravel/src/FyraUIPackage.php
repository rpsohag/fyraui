<?php

namespace FyraUI\Laravel;

use Illuminate\Support\ServiceProvider;

class FyraUIPackage extends ServiceProvider
{
    public function register()
    {
        // Register the service provider
        $this->app->register(FyraUIServiceProvider::class);
    }

    public function provides()
    {
        return ['fyraui'];
    }
}