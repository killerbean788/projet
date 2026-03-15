<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Les attributs qui peuvent être remplis (Mass Assignment).
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role', // utile si tu veux centraliser (ex: 'admin', 'etudiant', 'enseignant')
    ];

    /**
     * Les attributs qui doivent être cachés pour la sérialisation (JSON).
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Le cast des attributs (formatage automatique).
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}