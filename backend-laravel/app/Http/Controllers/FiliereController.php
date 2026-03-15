<?php

namespace App\Http\Controllers;

use App\Models\Filiere; // Assure-toi que le modèle existe
use Illuminate\Http\Request;

class FiliereController extends Controller
{
    public function index()
    {
        // On retourne toutes les filières pour les mettre dans le formulaire d'inscription
        return response()->json(Filiere::all());
    }
}
