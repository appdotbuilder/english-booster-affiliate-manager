<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin English Booster',
            'email' => 'admin@englishbooster.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'status' => 'approved',
            'phone' => '081234567890',
            'address' => 'Jl. Admin Street, Malang',
            'email_verified_at' => now(),
        ]);

        // Create sample affiliate users
        User::create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => Hash::make('password'),
            'role' => 'affiliate',
            'status' => 'approved',
            'phone' => '081234567891',
            'address' => 'Jl. Affiliate Street 1, Malang',
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Jane Smith',
            'email' => 'jane@example.com',
            'password' => Hash::make('password'),
            'role' => 'affiliate',
            'status' => 'pending',
            'phone' => '081234567892',
            'address' => 'Jl. Affiliate Street 2, Sidoarjo',
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'Bob Wilson',
            'email' => 'bob@example.com',
            'password' => Hash::make('password'),
            'role' => 'affiliate',
            'status' => 'approved',
            'phone' => '081234567893',
            'address' => 'Jl. Affiliate Street 3, Nganjuk',
            'email_verified_at' => now(),
        ]);
    }
}