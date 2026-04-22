<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\WalletController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\DebtController;
use App\Http\Controllers\DebtPaymentController;
use App\Http\Controllers\AnalyticsController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/philosophy', function () { return Inertia::render('Philosophy'); })->name('philosophy');
Route::get('/wealth', function () { return Inertia::render('Wealth'); })->name('wealth');
Route::get('/advisory', function () { return Inertia::render('Advisory'); })->name('advisory');
Route::get('/insights', function () { return Inertia::render('Insights'); })->name('insights');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    Route::get('/analytics', [AnalyticsController::class, 'index'])->name('analytics.index');
    Route::resource('wallets', WalletController::class);
    Route::resource('categories', CategoryController::class);
    Route::post('/transactions/quick', [\App\Http\Controllers\TransactionController::class, 'quickStore'])->name('transactions.quick');
    Route::resource('transactions', \App\Http\Controllers\TransactionController::class);
    Route::resource('debts', DebtController::class);
    Route::post('debt-payments', [DebtPaymentController::class, 'store'])->name('debt-payments.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
