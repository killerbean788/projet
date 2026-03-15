<?php

namespace App\Models;

// IMPORTANT : On change Model par Authenticatable
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class Enseignant extends Authenticatable // <--- Indispensable pour le login
{
    use HasApiTokens, Notifiable;

    protected $fillable = ['nom', 'prenom', 'email', 'specialite', 'password'];

    protected $hidden = ['password'];

    public function cours(): HasMany
    {
        return $this->hasMany(Cours::class);
    }
}