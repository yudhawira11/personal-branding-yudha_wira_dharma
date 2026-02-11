<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BrandingController;
use App\Http\Controllers\Api\HealthController;

Route::prefix('v1')->group(function () {
    Route::get('/health', [HealthController::class, 'show']);
    Route::get('/branding', [BrandingController::class, 'show']);
    Route::post('/contact', [BrandingController::class, 'contact']);

    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');
});
