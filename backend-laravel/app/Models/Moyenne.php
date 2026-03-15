<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Moyenne extends Model
{
    protected $fillable = ['valeur', 'semestre', 'date_calcul', 'etudiant_id'];

    public function etudiant(): BelongsTo
    {
        return $this->belongsTo(Etudiant::class);
    }

    // On réintègre ta logique de mention
    public function getMentionAttribute()
    {
        if ($this->valeur >= 16) return "Très Bien";
        if ($this->valeur >= 14) return "Bien";
        if ($this->valeur >= 12) return "Assez Bien";
        if ($this->valeur >= 10) return "Passable";
        return "Insuffisant";
    }
}