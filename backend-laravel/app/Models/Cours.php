<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Cours extends Model
{
    protected $fillable = ['libelle', 'code', 'enseignant_id'];

    // Relation : Le cours appartient à un enseignant
    public function enseignant(): BelongsTo
    {
        return $this->belongsTo(Enseignant::class);
    }

    public function notes(): HasMany
    {
        return $this->hasMany(Note::class);
    }

    public function etudiants() 
    {
        return $this->belongsToMany(Etudiant::class, 'inscriptions');
    }
}