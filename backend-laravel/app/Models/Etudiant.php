<?php

namespace App\Models;

// On remplace Model par Authenticatable pour permettre la connexion
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class Etudiant extends Authenticatable
{
    use HasApiTokens, Notifiable;

    // Ajoute bien 'email' et 'password' ici pour que Laravel puisse les lire
    protected $fillable = [
        'nom', 
        'prenom', 
        'email', 
        'password', 
        'matricule', 
        'date_naissance', 
        'filiere_id'
    ];

    // On cache le mot de passe quand on envoie les données vers React
    protected $hidden = ['password'];

    public function notes(): HasMany
    {
        return $this->hasMany(Note::class);
    }

    public function absences(): HasMany
    {
        return $this->hasMany(Absence::class);
    }

    public function filiere()
    {
        return $this->belongsTo(Filiere::class);
    }

    public function inscriptions()
    {
        return $this->hasMany(Inscription::class);
    }
}