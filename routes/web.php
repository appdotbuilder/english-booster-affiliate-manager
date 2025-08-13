<?php

use App\Http\Controllers\Admin\AffiliateManagementController;
use App\Http\Controllers\Admin\ProgramManagementController;
use App\Http\Controllers\Admin\ReferralManagementController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AffiliateController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ReferralController;
use Illuminate\Support\Facades\Route;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page - routes users based on role
Route::get('/', [HomeController::class, 'index'])->name('home');

// Public referral routes
Route::get('/referral/{referralCode}', [ReferralController::class, 'show'])->name('referral.show');
Route::post('/referral', [ReferralController::class, 'store'])->name('referral.store');

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Default dashboard (fallback)
    Route::get('dashboard', function () {
        return redirect()->route('home');
    })->name('dashboard');
    
    // Admin routes
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/', [AdminController::class, 'index'])->name('dashboard');
        Route::resource('affiliates', AffiliateManagementController::class)->only(['index', 'update']);
        Route::resource('referrals', ReferralManagementController::class)->only(['index', 'update']);
        Route::resource('programs', ProgramManagementController::class)->only(['index', 'update']);
    });
    
    // Affiliate routes
    Route::prefix('affiliate')->name('affiliate.')->group(function () {
        Route::get('/', [AffiliateController::class, 'index'])->name('dashboard');
        Route::get('/referral-links', [AffiliateController::class, 'create'])->name('referral-links');
        Route::get('/referrals', [AffiliateController::class, 'show'])->name('referrals');
        Route::get('/commissions', [AffiliateController::class, 'edit'])->name('commissions');
        Route::post('/generate-link', [AffiliateController::class, 'store'])->name('generate-link');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';