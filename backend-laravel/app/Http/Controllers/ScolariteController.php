<?php

namespace App\Http\Controllers;

use App\Models\Absence;
use App\Models\EmploiDuTemps;
use App\Models\Filiere; // Importé pour les stats
use App\Models\Etudiant;
use App\Models\Enseignant;
use App\Models\Cours;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse; // Pour typer la réponse

class ScolariteController extends Controller
{
    /**
     * Récupère les données pour le graphique circulaire (Pie Chart)
     * Format attendu par Recharts : [{name: "Filiere", value: 10}, ...]
     */
    public function getStatsFiliere(): JsonResponse
    {
        // On récupère les filières et on compte le nombre d'étudiants rattachés
        $stats = Filiere::withCount('etudiants')->get();

        // On reformate les données pour correspondre aux clés 'name' et 'value' du JS
        $data = $stats->map(function ($filiere) {
            return [
                'name' => $filiere->code, // Ex: "IA-BD"
                'value' => $filiere->etudiants_count // Le résultat de withCount
            ];
        });

        return response()->json($data);
    }

    public function getStats(): JsonResponse
    {
        return response()->json([
            'etudiants' => Etudiant::count(),
            'enseignants' => Enseignant::count(),
            'cours' => Cours::count(),
        ]);
    }

    public function getEmploiDuTemps()
    {
        // Récupère le planning avec les noms des cours et des salles
        return response()->json(EmploiDuTemps::with(['cours', 'salle'])->get());
    }

    public function marquerAbsence(Request $request)
    {
        $data = $request->validate([
            'etudiant_id' => 'required|exists:etudiants,id',
            'cours_id' => 'required|exists:cours,id',
            'date' => 'required|date',
            'justifiee' => 'boolean',
            'motif' => 'nullable|string'
        ]);

        $absence = Absence::create($data);
        return response()->json(['message' => 'Absence enregistrée', 'absence' => $absence]);
    }
}