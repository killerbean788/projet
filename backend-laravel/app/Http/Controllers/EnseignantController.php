<?php

namespace App\Http\Controllers;

use App\Models\Enseignant;
use Illuminate\Http\Request;

class EnseignantController extends Controller
{
    public function index()
    {
        return response()->json(Enseignant::all());
    }

    // Voir les cours assignés à un enseignant
    public function coursAssignes($id)
    {
        $enseignant = Enseignant::with('cours')->findOrFail($id);
        return response()->json($enseignant->cours);
    }



        public function mesCours(Request $request)
    {
        // On récupère l'enseignant (via l'auth ou un ID en test)
        // Ici on suppose que l'enseignant a une relation 'cours' dans son modèle
        $enseignant = 1;
        $cours = \App\Models\Cours::where('enseignant_id', $enseignant)
        ->with('filiere')
        ->get();

        return response()->json($cours);
    }
}