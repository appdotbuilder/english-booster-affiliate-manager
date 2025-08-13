<?php

namespace Database\Seeders;

use App\Models\Program;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProgramSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Online Programs
        Program::create([
            'name' => 'Online English Course - General',
            'description' => 'Comprehensive online English course for all levels',
            'type' => 'online',
            'price' => 500000.00,
            'commission_rate' => 15.00,
        ]);

        // Offline Programs - Malang Branch
        Program::create([
            'name' => 'Hompimpa - SD Students (Malang)',
            'description' => 'English course for elementary school students',
            'type' => 'offline',
            'branch' => 'malang',
            'program' => 'hompimpa',
            'price' => 750000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Cilukba - Pre-school Students (Malang)',
            'description' => 'English course for pre-school students',
            'type' => 'offline',
            'branch' => 'malang',
            'program' => 'cilukba',
            'price' => 650000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Hip Hip Hurray - SMP Students (Malang)',
            'description' => 'English course for junior high school students',
            'type' => 'offline',
            'branch' => 'malang',
            'program' => 'hip_hip_hurray',
            'price' => 850000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Insight Out - SMA Students (Malang)',
            'description' => 'English course for senior high school students',
            'type' => 'offline',
            'branch' => 'malang',
            'program' => 'insight_out',
            'price' => 950000.00,
            'commission_rate' => 12.00,
        ]);

        // Offline Programs - Sidoarjo Branch
        Program::create([
            'name' => 'Hompimpa - SD Students (Sidoarjo)',
            'description' => 'English course for elementary school students',
            'type' => 'offline',
            'branch' => 'sidoarjo',
            'program' => 'hompimpa',
            'price' => 750000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Cilukba - Pre-school Students (Sidoarjo)',
            'description' => 'English course for pre-school students',
            'type' => 'offline',
            'branch' => 'sidoarjo',
            'program' => 'cilukba',
            'price' => 650000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Hip Hip Hurray - SMP Students (Sidoarjo)',
            'description' => 'English course for junior high school students',
            'type' => 'offline',
            'branch' => 'sidoarjo',
            'program' => 'hip_hip_hurray',
            'price' => 850000.00,
            'commission_rate' => 12.00,
        ]);

        // Offline Programs - Nganjuk Branch
        Program::create([
            'name' => 'Hompimpa - SD Students (Nganjuk)',
            'description' => 'English course for elementary school students',
            'type' => 'offline',
            'branch' => 'nganjuk',
            'program' => 'hompimpa',
            'price' => 700000.00,
            'commission_rate' => 12.00,
        ]);

        Program::create([
            'name' => 'Hip Hip Hurray - SMP Students (Nganjuk)',
            'description' => 'English course for junior high school students',
            'type' => 'offline',
            'branch' => 'nganjuk',
            'program' => 'hip_hip_hurray',
            'price' => 800000.00,
            'commission_rate' => 12.00,
        ]);

        // Rombongan (Group) Programs
        Program::create([
            'name' => 'Group Course - Corporate Training',
            'description' => 'English course for corporate groups',
            'type' => 'rombongan',
            'price' => 2000000.00,
            'commission_rate' => 18.00,
        ]);

        Program::create([
            'name' => 'Group Course - School Partnership',
            'description' => 'English course for school partnerships',
            'type' => 'rombongan',
            'price' => 1500000.00,
            'commission_rate' => 18.00,
        ]);
    }
}