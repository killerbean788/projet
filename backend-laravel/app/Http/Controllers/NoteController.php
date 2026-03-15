<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function ajouterNote(Request $request)
    {
        $data = $request->validate([
            'etudiant_id' => 'required|exists:etudiants,id',
            'cours_id' => 'required|exists:cours,id',
            'valeur' => 'required|numeric|min:0|max:20',
            'coefficient' => 'required|numeric'
        ]);

        // Utilise les données insérées par votre Seeder (id, valeur, coeff)
        $note = Note::updateOrCreate(
            ['etudiant_id' => $data['etudiant_id'], 'cours_id' => $data['cours_id']],
            ['valeur' => $data['valeur'], 'coefficient' => $data['coefficient']]
        );

        return response()->json(['message' => 'Note enregistrée', 'note' => $note]);
    }


    public function etudiantsParCours($cours_id)
    {
        // On récupère les étudiants qui ont une inscription correspondant à ce cours
        // Note : Adapte 'inscriptions' selon le nom de ta table pivot si nécessaire
        $etudiants = \App\Models\Etudiant::whereHas('inscriptions', function($query) use ($cours_id) {
            $query->where('cours_id', $cours_id);
        })->get();

        return response()->json($etudiants);
    }

    public function statsCours($cours_id)
    {
        // On récupère toutes les valeurs des notes pour ce cours
        $notes = \App\Models\Note::where('cours_id', $cours_id)->pluck('valeur');
        if ($notes->isEmpty()) {
            return response()->json(['message' => 'Pas cour de notes'],200);
        }
        return response()->json([
            'moyenne' => round($notes->avg(), 2),
            'min' => $notes->min(),
            'max' => $notes->max(),
            'reussite' => round(($notes->filter(fn($n) => $n >= 10)->count() / $notes->count()) * 100, 1)
        ]);
    
    }
}