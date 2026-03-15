<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EtudiantController;
use App\Http\Controllers\EnseignantController;
use App\Http\Controllers\BulletinController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\ScolariteController;
use App\Http\Controllers\FiliereController;

// 1. AUTH & PUBLIC
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// 2. ÉTUDIANTS
Route::prefix('etudiants')->group(function () {
    Route::get('/stats', function() {
        return response()->json(['total' => \App\Models\Etudiant::count()]);
    });

    Route::get('/', [EtudiantController::class, 'index']);
    Route::post('/', [EtudiantController::class, 'store']);

    Route::get('/{id}/bulletin', [BulletinController::class, 'genererBulletin']);

    Route::get('/{id}', [EtudiantController::class, 'show']);
    Route::put('/{id}', [EtudiantController::class, 'update']);
    Route::delete('/{id}', [EtudiantController::class, 'destroy']);
});

// 3. PÉDAGOGIE & NOTES
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/cours/{id}/etudiants', [NoteController::class, 'etudiantsParCours']);
    Route::post('/notes/enregistrer', [NoteController::class, 'ajouterNote']);
});

// 4. STATS ADMIN
Route::prefix('admin')->group(function () {
    Route::get('/stats', [ScolariteController::class, 'getStats']);
    Route::get('/stats-filiere', [ScolariteController::class, 'getStatsFiliere']);
});