<?php

namespace App\Http\Controllers;

use App\Models\Etudiant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class EtudiantController extends Controller
{
    public function index()
    {
        return response()->json(Etudiant::with('filiere')->get());
    }

    public function show($id)
    {
        $etudiant = Etudiant::with(['filiere', 'inscriptions.cours'])->findOrFail($id);
        return response()->json($etudiant);
    }

    public function store(Request $request) 
    {
        $validated = $request->validate([
            'nom'            => 'required|string',
            'prenom'         => 'required|string',
            'matricule'      => 'required|string|unique:etudiants',
            'filiere_id'     => 'required|exists:filieres,id',
            'date_naissance' => 'nullable|date', 
        ]);

        $validated['email'] = strtolower($request->prenom . '.' . $request->nom . '@univ.fr');
        $validated['password'] = Hash::make('etudiant123'); 
        
        if (empty($validated['date_naissance'])) {
            $validated['date_naissance'] = '2005-01-01';
        }

        $etudiant = Etudiant::create($validated);
        
        return response()->json([
            'message' => 'Étudiant inscrit avec succès',
            'etudiant' => $etudiant
        ], 201);
    }

    // --- NOUVELLE MÉTHODE : UPDATE ---
    public function update(Request $request, $id)
    {
        $etudiant = Etudiant::findOrFail($id);

        $validated = $request->validate([
            'nom'            => 'required|string',
            'prenom'         => 'required|string',
            // On ignore l'ID actuel pour la règle unique du matricule
            'matricule'      => 'required|string|unique:etudiants,matricule,' . $id,
            'filiere_id'     => 'required|exists:filieres,id',
            'date_naissance' => 'nullable|date',
        ]);

        $etudiant->update($validated);

        return response()->json([
            'message' => 'Étudiant mis à jour avec succès',
            'etudiant' => $etudiant->load('filiere')
        ], 200);
    }

    // --- NOUVELLE MÉTHODE : DESTROY ---
    public function destroy($id)
    {
        $etudiant = Etudiant::findOrFail($id);
        $etudiant->delete();

        return response()->json([
            'message' => 'Étudiant supprimé avec succès'
        ], 200);
    }

    // --- MÉTHODE POUR LES STATS (utilisée dans ton Dashboard) ---
    public function stats()
    {
        return response()->json([
            'total' => Etudiant::count()
        ]);
    }

    public function obtenirBulletin($id)
    {
        $etudiant = \App\Models\Etudiant::with(['notes.cours', 'filiere'])->findOrFail($id);
        $totalPoints = 0;
        $totalCoefficients = 0;
        $details = [];

        foreach ($etudiant->notes as $note) {
            $coeff = $note->coefficient ?? $note->cours->coefficient ?? 1;
            $points = $note->valeur * $coeff;
            $totalPoints += $points;
            $totalCoefficients += $coeff;

            $details[] = [
                'matiere' => $note->cours->nm,
                'note' => $note->valeur,
                'coeff' => $coeff,
                'total' => $points
            ];
        }
        $moyenneGenerale = $totalCoefficients > 0 ? round($totalPoints / $totalCoefficients, 2) : 0;

        return response()->json([
            'etudiant' => $etudiant->nom . ' ' . $etudiant->prenom,
            'filiere' => $etudiant->filiere->nom ?? 'N/A',
            'resultats' => $details,
            'moyenne_generale' => $moyenneGenerale,
            'mention' => $this->getMention($moyenneGenerale)
        ]);
    }

    private function getMention($moyenne) {
        if ($moyenne >= 16) return 'Très Bien';
        if ($moyenne >= 14) return 'Bien';
        if ($moyenne >= 12) return 'Assez Bien';
        if ($moyenne >= 10) return 'Passable';
        return 'Ajourné';
    }
}