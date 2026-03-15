<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Absence extends Model
{
    protected $fillable = ['date', 'justifiee', 'motif', 'etudiant_id', 'cours_id'];

    // Cast pour transformer automatiquement la colonne 0/1 en vrai booléen
    protected $casts = [
        'justifiee' => 'boolean',
        'date' => 'date'
    ];

    public function etudiant(): BelongsTo
    {
        return $this->belongsTo(Etudiant::class);
    }

    public function cours(): BelongsTo
    {
        return $this->belongsTo(Cours::class);
    }
}