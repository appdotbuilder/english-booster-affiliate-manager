<?php

namespace Database\Factories;

use App\Models\Program;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Referral>
 */
class ReferralFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = $this->faker->randomElement(['pending', 'enrolled', 'cancelled']);
        
        return [
            'affiliate_id' => User::factory()->state(['role' => 'affiliate']),
            'program_id' => Program::factory(),
            'referral_code' => Referral::generateReferralCode(),
            'customer_name' => $this->faker->name(),
            'customer_email' => $this->faker->unique()->safeEmail(),
            'customer_phone' => $this->faker->phoneNumber(),
            'status' => $status,
            'commission_amount' => $status === 'enrolled' ? $this->faker->randomFloat(2, 50000, 300000) : null,
            'enrolled_at' => $status === 'enrolled' ? $this->faker->dateTimeBetween('-1 month', 'now') : null,
            'notes' => $this->faker->optional()->sentence(),
        ];
    }

    /**
     * Indicate that the referral is enrolled.
     */
    public function enrolled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'enrolled',
            'enrolled_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
            'commission_amount' => $this->faker->randomFloat(2, 50000, 300000),
        ]);
    }

    /**
     * Indicate that the referral is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
            'enrolled_at' => null,
            'commission_amount' => null,
        ]);
    }
}