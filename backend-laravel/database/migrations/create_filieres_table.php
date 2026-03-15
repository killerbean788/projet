<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. On crée la table filieres
        Schema::create('filieres', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('code')->unique();
            $table->timestamps();
        });

        // 2. On ajoute la colonne filiere_id à la table etudiants
        Schema::table('etudiants', function (Blueprint $table) {
            // On l'ajoute juste après l'ID pour la clarté
            $table->foreignId('filiere_id')->after('id')->constrained('filieres')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        // On retire la contrainte avant de supprimer la table
        Schema::table('etudiants', function (Blueprint $table) {
            $table->dropForeign(['filiere_id']);
            $table->dropColumn('filiere_id');
        });
        
        Schema::dropIfExists('filieres');
    }
};