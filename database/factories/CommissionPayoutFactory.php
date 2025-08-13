<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\CommissionPayout>
 */
class CommissionPayoutFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = $this->faker->randomElement(['pending', 'paid', 'cancelled']);
        
        return [
            'affiliate_id' => User::factory()->state(['role' => 'affiliate']),
            'amount' => $this->faker->randomFloat(2, 50000, 500000),
            'status' => $status,
            'description' => $this->faker->sentence(),
            'paid_at' => $status === 'paid' ? $this->faker->dateTimeBetween('-1 month', 'now') : null,
            'payment_method' => $status === 'paid' ? $this->faker->randomElement(['bank_transfer', 'paypal', 'gopay', 'ovo']) : null,
            'payment_reference' => $status === 'paid' ? $this->faker->uuid() : null,
        ];
    }

    /**
     * Indicate that the payout is paid.
     */
    public function paid(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'paid',
            'paid_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
            'payment_method' => $this->faker->randomElement(['bank_transfer', 'paypal', 'gopay', 'ovo']),
            'payment_reference' => $this->faker->uuid(),
        ]);
    }
}