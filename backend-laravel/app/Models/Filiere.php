<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Filiere extends Model
{
    use HasFactory;

    // Les colonnes que l'on peut remplir via le Seeder ou un formulaire
    protected $fillable = [
        'nom',
        'code'
    ];

    /**
     * Relation : Une filière possède plusieurs étudiants.
     * Cela permet de faire : $filiere->etudiants
     */
    public function etudiants(): HasMany
    {
        return $this->hasMany(Etudiant::class);
    }
}