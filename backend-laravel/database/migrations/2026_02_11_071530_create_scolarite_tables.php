<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Run the migrations.
    public function up(): void
    {
        // Table Salles
        Schema::create('salles', function (Blueprint $table) {
            $table->id();
            $table->string('nom'); // Correspond au "numero" dans ton PHP
            $table->integer('capacite');
            $table->timestamps();
        });

        // Table Enseignants
        Schema::create('enseignants', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('prenom');
            $table->string('email')->unique();
            $table->string('specialite');
            $table->string('password')->nullable(); // Pour le mot_de_passe de ton PHP
            $table->timestamps();
        });

        // Table Etudiants
        Schema::create('etudiants', function (Blueprint $table) {
            $table->id();
            $table->string('matricule')->unique();
            $table->string('nom');
            $table->string('prenom');
            $table->string('email')->unique()->nullable();
            $table->date('date_naissance'); // Correspond à dateInscription/dateNaissance
            $table->string('password')->nullable();
            $table->timestamps();
        });

        // Table Cours
        Schema::create('cours', function (Blueprint $table) {
            $table->id();
            $table->string('libelle'); // Correspond à "intitule"
            $table->string('code')->unique(); // Correspond à "semestre" ou code spécifique
            $table->integer('quotaMax')->default(30);
            $table->integer('places_restantes')->default(30);
            $table->foreignId('enseignant_id')->nullable()->constrained('enseignants')->onDelete('set null');
            $table->timestamps();
        });

        // Table Inscriptions
        Schema::create('inscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('etudiant_id')->constrained()->onDelete('cascade');
            $table->foreignId('cours_id')->constrained()->onDelete('cascade');
            $table->date('date_inscription');
            $table->timestamps();
        });

        // Table Notes
        Schema::create('notes', function (Blueprint $table) {
            $table->id();
            $table->float('valeur');
            $table->float('coefficient')->default(1.0);
            $table->foreignId('etudiant_id')->constrained()->onDelete('cascade');
            $table->foreignId('cours_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });

        // --- NOUVELLES TABLES AJOUTÉES ---

        // Table Absences
        Schema::create('absences', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->boolean('justifiee')->default(false);
            $table->string('motif')->nullable();
            $table->foreignId('etudiant_id')->constrained()->onDelete('cascade');
            $table->foreignId('cours_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });

        // Table Moyennes
        Schema::create('moyennes', function (Blueprint $table) {
            $table->id();
            $table->float('valeur');
            $table->string('semestre');
            $table->date('date_calcul');
            $table->foreignId('etudiant_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });

        // Table Emploi du Temps
        Schema::create('emploi_du_temps', function (Blueprint $table) {
            $table->id();
            $table->string('jour'); // Lundi, Mardi...
            $table->time('heure_debut');
            $table->time('heure_fin');
            $table->foreignId('cours_id')->constrained()->onDelete('cascade');
            $table->foreignId('salle_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('emploi_du_temps');
        Schema::dropIfExists('moyennes');
        Schema::dropIfExists('absences');
        Schema::dropIfExists('notes');
        Schema::dropIfExists('inscriptions');
        Schema::dropIfExists('cours');
        Schema::dropIfExists('etudiants');
        Schema::dropIfExists('enseignants');
        Schema::dropIfExists('salles');
    }
};