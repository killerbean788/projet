<?php

namespace App\Http\Controllers;

use App\Models\Salle;
use Illuminate\Http\Request;

class SalleController extends Controller
{
    public function index()
    {
        return response()->json(Salle::all());
    }

    // Voir si une salle est occupée (via l'emploi du temps)
    public function occupation($id)
    {
        $salle = Salle::with('emploiDuTemps.cours')->findOrFail($id);
        return response()->json($salle);
    }
}