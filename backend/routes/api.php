<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\BookController;
use App\Models\User;

Route::middleware('guest')->post('/login', [AuthenticatedSessionController::class, 'store']);
Route::middleware('auth:sanctum')->post('/logout', [AuthenticatedSessionController::class, 'destroy']);
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->post('/users', [UserController::class, 'store']);

Route::middleware('auth:sanctum')->post('/books', [BookController::class, 'store']);

Route::middleware('auth:sanctum')->get('/users', [UserController::class, 'index']);

Route::middleware('auth:sanctum')->get('/books', [BookController::class, 'index']);

Route::middleware('auth:sanctum')->get('/books/{id}', [BookController::class, 'show']);

Route::middleware('auth:sanctum')->put('/books/{id}', [BookController::class, 'update']);

Route::middleware('auth:sanctum')->delete('/books/{id}', [BookController::class, 'destroy']);

Route::middleware('auth:sanctum')->get('/users/{id}', [UserController::class, 'show']);

Route::middleware('auth:sanctum')->delete('/users/{id}', [UserController::class, 'destroy']);

Route::middleware('auth:sanctum')->put('/users/{id}', [UserController::class, 'update']);

Route::middleware('auth:sanctum')->post('/save-codes', [BookController::class, 'storeCodes']);

Route::middleware('auth:sanctum')->get('/books/{id}/codes', [BookController::class, 'getCodes']);

Route::middleware('auth:sanctum')->post('/submit-code', [BookController::class, 'submitCode']);

Route::middleware('auth:sanctum')->post('/profile/{id}', [UserController::class, 'show']);

