<?php

namespace App\Http\Controllers;

use App\Models\Etudiant;
use Illuminate\Http\JsonResponse;

class BulletinController extends Controller
{
    public function genererBulletin($id): JsonResponse
    {
        $etudiant = Etudiant::with(['inscriptions.cours', 'inscriptions.notes'])->findOrFail($id);
        
        $totalPoints = 0; $totalCoeffs = 0;
        $resultats = $etudiant->inscriptions->map(function ($ins) use (&$totalPoints, &$totalCoeffs) {
            $note = $ins->notes->avg('valeur') ?? 0;
            $coeff = $ins->cours->coefficient ?? 1;
            $totalPoints += ($note * $coeff); $totalCoeffs += $coeff;
            return [
                'matiere' => $ins->cours->libelle,
                'note'    => round($note, 2),
                'coeff'   => $coeff
            ];
        });

        return response()->json([
            'etudiant' => [
                'nom_complet' => $etudiant->prenom . ' ' . $etudiant->nom,
                'matricule' => $etudiant->matricule,
            ],
            'stats' => [
                'moyenne' => $totalCoeffs > 0 ? round($totalPoints / $totalCoeffs, 2) : 0,
                'absences' => 2,
                'sessions' => 3,
                'credits' => '24/30'
            ],
            'resultats' => $resultats
        ]);
    }
}