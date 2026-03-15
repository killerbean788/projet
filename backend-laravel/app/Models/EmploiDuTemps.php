<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmploiDuTemps extends Model
{
    // Laravel cherchera par défaut la table "emploi_du_temps" (pluriel de la classe)
    // On précise le nom de la table si elle est au singulier dans ta BDD :
    protected $table = 'emploi_du_temps';

    protected $fillable = ['jour', 'heure_debut', 'heure_fin', 'cours_id', 'salle_id'];

    public function cours(): BelongsTo
    {
        return $this->belongsTo(Cours::class);
    }

    public function salle(): BelongsTo
    {
        return $this->belongsTo(Salle::class);
    }
}