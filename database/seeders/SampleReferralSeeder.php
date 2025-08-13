<?php

namespace Database\Seeders;

use App\Models\Program;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SampleReferralSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        $affiliates = User::affiliates()->approved()->get();
        $programs = Program::active()->get();

        if ($affiliates->isEmpty() || $programs->isEmpty()) {
            return;
        }

        // Create some enrolled referrals for John Doe
        $john = $affiliates->where('email', 'john@example.com')->first();
        if ($john) {
            // Enrolled referrals
            for ($i = 0; $i < 5; $i++) {
                $program = $programs->random();
                Referral::create([
                    'affiliate_id' => $john->id,
                    'program_id' => $program->id,
                    'referral_code' => Referral::generateReferralCode(),
                    'customer_name' => fake()->name(),
                    'customer_email' => fake()->unique()->safeEmail(),
                    'customer_phone' => fake()->phoneNumber(),
                    'status' => 'enrolled',
                    'commission_amount' => $program->calculateCommission(),
                    'enrolled_at' => fake()->dateTimeBetween('-2 months', 'now'),
                    'notes' => 'Enrolled successfully',
                ]);
            }

            // Pending referrals
            for ($i = 0; $i < 3; $i++) {
                $program = $programs->random();
                Referral::create([
                    'affiliate_id' => $john->id,
                    'program_id' => $program->id,
                    'referral_code' => Referral::generateReferralCode(),
                    'customer_name' => fake()->name(),
                    'customer_email' => fake()->unique()->safeEmail(),
                    'customer_phone' => fake()->phoneNumber(),
                    'status' => 'pending',
                    'notes' => 'Waiting for enrollment confirmation',
                ]);
            }
        }

        // Create some referrals for Bob Wilson
        $bob = $affiliates->where('email', 'bob@example.com')->first();
        if ($bob) {
            // Enrolled referrals
            for ($i = 0; $i < 3; $i++) {
                $program = $programs->random();
                Referral::create([
                    'affiliate_id' => $bob->id,
                    'program_id' => $program->id,
                    'referral_code' => Referral::generateReferralCode(),
                    'customer_name' => fake()->name(),
                    'customer_email' => fake()->unique()->safeEmail(),
                    'customer_phone' => fake()->phoneNumber(),
                    'status' => 'enrolled',
                    'commission_amount' => $program->calculateCommission(),
                    'enrolled_at' => fake()->dateTimeBetween('-1 month', 'now'),
                    'notes' => 'Successfully enrolled through referral',
                ]);
            }

            // One cancelled referral
            $program = $programs->random();
            Referral::create([
                'affiliate_id' => $bob->id,
                'program_id' => $program->id,
                'referral_code' => Referral::generateReferralCode(),
                'customer_name' => fake()->name(),
                'customer_email' => fake()->unique()->safeEmail(),
                'customer_phone' => fake()->phoneNumber(),
                'status' => 'cancelled',
                'notes' => 'Customer decided not to enroll',
            ]);
        }
    }
}