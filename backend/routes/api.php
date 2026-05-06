<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;

// Health check for keep-alive
Route::get('/health', function() {
    return response()->json(['status' => 'ok']);
});

// Public routes
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Auth routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login',    [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me',      [AuthController::class, 'me']);
});

Route::get('/home', [PublicController::class, 'index']);
Route::get('/shop', [PublicController::class, 'products']);
Route::get('/categories', [PublicController::class, 'categories']);
Route::get('/products/{product:slug}', [PublicController::class, 'show']);

// Protected Client Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/checkout', [CheckoutController::class, 'store']);
    Route::get('/orders', [CheckoutController::class, 'index']);
});

// Admin routes (Protected by Sanctum and Admin Middleware)
Route::middleware(['auth:sanctum', 'admin.token'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard']);
    
    // Products
    Route::get('/products', [AdminController::class, 'products']);
    Route::post('/products', [AdminController::class, 'storeProduct']);
    Route::post('/products/{product}', [AdminController::class, 'updateProduct']); // Use POST for FormData support
    Route::delete('/products/{product}', [AdminController::class, 'destroyProduct']);
    
    // Categories
    Route::get('/categories', [AdminController::class, 'indexCategories']);
    Route::post('/categories', [AdminController::class, 'storeCategory']);
    Route::post('/categories/{category}', [AdminController::class, 'updateCategory']); // Use POST for FormData support
    Route::delete('/categories/{category}', [AdminController::class, 'deleteCategory']);

    // Orders
    Route::get('/orders', [AdminController::class, 'orders']);
    Route::put('/orders/{order}/status', [AdminController::class, 'updateOrder']);
    Route::delete('/orders/{order}', [AdminController::class, 'deleteOrder']);

    // Users
    Route::get('/users', [AdminController::class, 'users']);
    Route::post('/users', [AdminController::class, 'storeUser']);
    Route::put('/users/{user}/role', [AdminController::class, 'updateUserRole']);
    Route::put('/users/{user}/ban', [AdminController::class, 'toggleBan']);
    Route::post('/users/{user}/status', [AdminController::class, 'updateStatus']);
    Route::post('/users/{user}/reset-password', [AdminController::class, 'resetPassword']);
    Route::delete('/users/{user}', [AdminController::class, 'deleteUser']);
});

