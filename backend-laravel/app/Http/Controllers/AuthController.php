<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Etudiant;
use App\Models\Enseignant;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    // On cherche dans les deux tables
    $user = Enseignant::where('email', $request->email)->first();
    $role = 'enseignant';

    if (!$user) {
        $user = Etudiant::where('email', $request->email)->first();
        $role = 'etudiant';
    }

    if ($user && Hash::check($request->password, $user->password)) {
        // IMPORTANT: On crée le token et on renvoie le ROLE
        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json([
            'status' => 'success',
            'token' => $token,
            'role' => $role,
            'user' => $user
        ]);
    }

    return response()->json(['message' => 'Email ou mot de passe incorrect'], 401);
}

public function register(Request $request)
{
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|email|unique:etudiants,email|unique:enseignants,email',
        'password' => 'required|min:6',
        'role' => 'required|in:etudiant,enseignant',
    ]);

    // On hache le mot de passe avant l'enregistrement
    $validated['password'] = Hash::make($request->password);

    if ($request->role === 'enseignant') {
        $user = Enseignant::create([
            'nom' => $validated['nom'],
            'prenom' => $validated['prenom'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);
    } else {
        $user = Etudiant::create([
            'nom' => $validated['nom'],
            'prenom' => $validated['prenom'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'matricule' => 'MAT-' . strtoupper(uniqid()), // Génère un matricule auto
        ]);
    }

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'status' => 'success',
        'message' => 'Utilisateur créé avec succès',
        'token' => $token,
        'role' => $request->role,
        'user' => $user
    ], 201);
}
}