<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\LivreController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('livres', [LivreController::class, 'index']);
Route::get('livres/{id}', [LivreController::class, 'show']);
Route::post('livres', [LivreController::class, 'store']);



