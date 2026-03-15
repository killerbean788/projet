<?php

namespace Database\Seeders; // <--- Vérifie que cette ligne est bien présente !

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Ton code de création ici
        User::create([
            'name' => 'Jean Prof',
            'email' => 'prof@ecole.com',
            'password' => Hash::make('password'),
            'role' => 'enseignant',
        ]);

        User::create([
            'name' => 'Alice Etudiante',
            'email' => 'alice@ecole.com',
            'password' => Hash::make('password'),
            'role' => 'etudiant',
        ]);
    }
}