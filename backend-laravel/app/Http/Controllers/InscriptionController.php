<?php

namespace App\Http\Controllers;

use App\Models\Cours;
use App\Models\Inscription;
use Illuminate\Http\Request;

class InscriptionController extends Controller
{
    public function inscrire(Request $request)
    {
        $request->validate([
            'etudiant_id' => 'required|exists:etudiants,id',
            'cours_id' => 'required|exists:cours,id'
        ]);

        $cours = Cours::findOrFail($request->cours_id);

        // Vérification du quota
        if ($cours->places_restantes <= 0) {
            return response()->json(['message' => 'Ce cours est complet'], 400);
        }

        $inscription = Inscription::create([
            'etudiant_id' => $request->etudiant_id,
            'cours_id' => $request->cours_id,
            'date_inscription' => now()
        ]);

        // Mise à jour automatique des places
        $cours->decrement('places_restantes');

        return response()->json(['message' => 'Inscription réussie', 'data' => $inscription]);
    }
}