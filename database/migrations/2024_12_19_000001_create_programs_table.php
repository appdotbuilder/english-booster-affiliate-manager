<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->enum('type', ['online', 'offline', 'rombongan']);
            $table->enum('branch', ['malang', 'sidoarjo', 'nganjuk'])->nullable();
            $table->enum('program', ['hompimpa', 'cilukba', 'hip_hip_hurray', 'insight_out'])->nullable();
            $table->decimal('price', 10, 2);
            $table->decimal('commission_rate', 5, 2)->default(10.00)->comment('Commission percentage');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            // Indexes for performance
            $table->index(['type', 'branch']);
            $table->index(['is_active', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('programs');
    }
};