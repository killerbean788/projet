<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Etudiant;
use App\Models\Filiere;
use App\Models\Cours;
use App\Models\Inscription;
use App\Models\Note;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class BulletinTestSeeder extends Seeder
{
    public function run()
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        Note::truncate(); Inscription::truncate(); Cours::truncate(); Etudiant::truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $filiere = Filiere::firstOrCreate(['nom' => 'Informatique'], ['code' => 'INFO-001']);

        // Création de l'utilisateur pour le test de connexion
        $lucas = Etudiant::create([
            'nom' => 'PETIT',
            'prenom' => 'Lucas',
            'email' => 'lucas.petit@etud.univ.fr',
            'password' => Hash::make('password'), // Mot de passe : password
            'matricule' => 'AS-2024-0001',
            'filiere_id' => $filiere->id,
            'date_naissance' => '2004-05-12'
        ]);

        $matieres = [
            ['libelle' => 'Mathématiques', 'code' => 'MATH101', 'coeff' => 3, 'note' => 15],
            ['libelle' => 'Algorithmique', 'code' => 'ALGO101', 'coeff' => 4, 'note' => 12],
            ['libelle' => 'Bases de Données', 'code' => 'BDD101', 'coeff' => 2, 'note' => 18],
        ];

        foreach ($matieres as $m) {
            $cours = Cours::create([
                'libelle' => $m['libelle'], 'code' => $m['code'], 
                'coefficient' => $m['coeff'], 'quotaMax' => 30, 'places_restantes' => 30
            ]);

            $ins = Inscription::create(['etudiant_id' => $lucas->id, 'cours_id' => $cours->id, 'date_inscription' => now()]);
            Note::create(['inscription_id' => $ins->id, 'etudiant_id' => $lucas->id, 'cours_id' => $cours->id, 'valeur' => $m['note'], 'date_saisie' => now()]);
        }
    }
}