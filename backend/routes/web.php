<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\RegisteredUserController;
use Laravel\Sanctum\Http\Controllers\CsrfCookieController;

Route::get('/', function () {
    return ['Laravel' => app()->version()];
});

// Route::middleware(['web', 'guest'])->group(function () {
//     Route::post('/register', [RegisteredUserController::class, 'store']);
// });


require __DIR__.'/auth.php';


