<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use App\Models\Filiere;

class ScolariteSeeder extends Seeder
{
    public function getStatsFiliere()
    {
        $stats = Filiere::withCount('etudiants')->get()->map(function($filiere) {
            return [
                'name' => $filiere->code,
                'value' => $filiere->etudiants_count
            ];
        });
        return response()->json($stats);
    }

    public function run(): void
    {
        // Nettoyage de TOUTES les tables
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('users')->truncate();
        DB::table('absences')->truncate();
        DB::table('notes')->truncate();
        DB::table('emploi_du_temps')->truncate();
        DB::table('inscriptions')->truncate();
        DB::table('cours')->truncate();
        DB::table('etudiants')->truncate();
        DB::table('salles')->truncate();
        DB::table('enseignants')->truncate();
        DB::table('filieres')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        // 1. Filières (Inchangé)
        DB::table('filieres')->insert([
            ['id' => 1, 'nom' => 'Intelligence Artificielle et Big Data', 'code' => 'IA-BD', 'created_at' => now()],
            ['id' => 2, 'nom' => 'Sécurité Informatique', 'code' => 'SI', 'created_at' => now()],
            ['id' => 3, 'nom' => 'Système Réseaux Informatique', 'code' => 'SRI', 'created_at' => now()],
        ]);

        // 2. Enseignants + Users
        $profs = [
            ['id' => 1, 'nom' => 'Dupont',   'prenom' => 'Marie',    'email' => 'marie.dupont@univ.fr',   'specialite' => 'Mathématiques'],
            ['id' => 2, 'nom' => 'Martin',   'prenom' => 'Jean',     'email' => 'jean.martin@univ.fr',    'specialite' => 'Informatique'],
            ['id' => 3, 'nom' => 'Bernard',  'prenom' => 'Sophie',   'email' => 'sophie.bernard@univ.fr', 'specialite' => 'Physique'],
            ['id' => 4, 'nom' => 'Leroy',    'prenom' => 'Thomas',   'email' => 'thomas.leroy@univ.fr',   'specialite' => 'Réseaux'],
            ['id' => 5, 'nom' => 'Garcia',   'prenom' => 'Anaïs',    'email' => 'anais.garcia@univ.fr',   'specialite' => 'Bases de données'],
            ['id' => 6, 'nom' => 'Nguyen',   'prenom' => 'Paul',     'email' => 'paul.nguyen@univ.fr',    'specialite' => 'Sécurité'],
            ['id' => 7, 'nom' => 'Moreau',   'prenom' => 'Clara',    'email' => 'clara.moreau@univ.fr',   'specialite' => 'Développement Web'],
            ['id' => 8, 'nom' => 'Diallo',   'prenom' => 'Ibrahima', 'email' => 'ibrahima.diallo@univ.fr','specialite' => 'Intelligence Artificielle'],
            ['id' => 9, 'nom' => 'Rossi',    'prenom' => 'Elena',    'email' => 'elena.rossi@univ.fr',    'specialite' => 'Algorithmique'],
            ['id' => 10,'nom' => 'Koulibaly','prenom' => 'Moussa',   'email' => 'moussa.koulibaly@univ.fr','specialite' => 'Systèmes d\'exploitation'],
        ];

        foreach ($profs as $p) {
            DB::table('enseignants')->insert([
                'id' => $p['id'], 'nom' => $p['nom'], 'prenom' => $p['prenom'], 'email' => $p['email'], 
                'specialite' => $p['specialite'], 'password' => Hash::make('password123'), 'created_at' => now()
            ]);
            DB::table('users')->insert([
                'name' => $p['prenom'] . ' ' . $p['nom'], 'email' => $p['email'],
                'password' => Hash::make('password123'), 'role' => 'enseignant', 'created_at' => now()
            ]);
        }

        // 3. Salles (Inchangé)
        DB::table('salles')->insert([
            ['id' => 1, 'nom' => 'A101', 'capacite' => 30, 'created_at' => now()],
            ['id' => 2, 'nom' => 'A102', 'capacite' => 25, 'created_at' => now()],
            ['id' => 3, 'nom' => 'B201', 'capacite' => 50, 'created_at' => now()],
            ['id' => 4, 'nom' => 'Lab Info 1', 'capacite' => 20, 'created_at' => now()],
        ]);

        // 4. Étudiants + Users (Inchangé)
        for ($i = 1; $i <= 50; $i++) {
            $f_id = ($i <= 17) ? 1 : (($i <= 34) ? 2 : 3);
            $email = ($i === 1) ? 'lucas.petit@etud.univ.fr' : "etudiant$i@etud.univ.fr";
            $nom = ($i === 1) ? 'Petit' : "Nom$i";
            $prenom = ($i === 1) ? 'Lucas' : "Prenom$i";
            
            DB::table('etudiants')->insert([
                'id' => $i, 'filiere_id' => $f_id, 'nom' => $nom, 'prenom' => $prenom, 
                'email' => $email, 'matricule' => 'ETU'.str_pad($i, 3, '0', STR_PAD_LEFT), 
                'date_naissance' => '2005-01-01', 'password' => Hash::make('etudiant123'), 'created_at' => now()
            ]);
            DB::table('users')->insert([
                'name' => "$prenom $nom", 'email' => $email,
                'password' => Hash::make('etudiant123'), 'role' => 'etudiant', 'created_at' => now()
            ]);
        }

        // 5. Ajout des 30 COURS (Inchangé)
        $listeMatieres = [
            'Algèbre Linéaire', 'Java', 'Physique', 'Bases de Données', 'IA Fondamentaux', 'Réseaux', 'Sécurité', 'Web',
            'Python', 'Probabilités', 'Cloud', 'Algorithmique', 'Statistiques', 'Deep Learning', 'Big Data', 'Analyse',
            'Compilation', 'UX Design', 'Graphes', 'Mobile', 'Architecture', 'OS', 'Droit', 'Anglais', 'IoT',
            'Blockchain', 'Virtualisation', 'Cryptographie', 'Agile', 'Projet Annuel'
        ];

        foreach ($listeMatieres as $index => $nom) {
            DB::table('cours')->insert([
                'id' => $index + 1,
                'libelle' => $nom,
                'code' => 'COURS-' . (100 + $index),
                'enseignant_id' => ($index % 3) + 1,
                'created_at' => now()
            ]);
        }

        // 6. EMPLOI DU TEMPS (Inchangé)
        $jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
        $creneaux = [['07:30:00', '10:30:00'], ['10:30:00', '13:30:00'], ['13:30:00', '16:30:00']];
        $cCount = 1;
        foreach ($jours as $j) {
            foreach ($creneaux as $c) {
                for ($s = 1; $s <= 2; $s++) {
                    if ($cCount <= 30) {
                        DB::table('emploi_du_temps')->insert([
                            'jour' => $j, 'heure_debut' => $c[0], 'heure_fin' => $c[1],
                            'cours_id' => $cCount, 'salle_id' => $s, 'created_at' => now()
                        ]);
                        $cCount++;
                    }
                }
            }
        }

        // 7. REMPLISSAGE AUTOMATIQUE DES NOTES (Correction pour afficher les matières)
        // On inscrit Lucas (ID 1) à CHAQUE cours et on lui donne une note
        for ($cId = 1; $cId <= 30; $cId++) {
            DB::table('inscriptions')->insert([
                'etudiant_id' => 1,
                'cours_id' => $cId,
                'date_inscription' => now(),
                'created_at' => now()
            ]);

            DB::table('notes')->insert([
                'valeur' => rand(10, 18), 
                'coefficient' => 1.0, 
                'etudiant_id' => 1, 
                'cours_id' => $cId, 
                'created_at' => now()
            ]);
        }

        // Reste des données originales
        DB::table('absences')->insert([
            ['date' => '2026-02-01', 'justifiee' => false, 'motif' => 'Non justifié', 'etudiant_id' => 1, 'cours_id' => 2, 'created_at' => now()]
        ]);
    }
}