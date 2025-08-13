<?php

namespace Database\Factories;

use App\Models\Program;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Program>
 */
class ProgramFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = $this->faker->randomElement(['online', 'offline', 'rombongan']);
        $branch = $type === 'offline' ? $this->faker->randomElement(['malang', 'sidoarjo', 'nganjuk']) : null;
        $program = $type === 'offline' ? $this->faker->randomElement(['hompimpa', 'cilukba', 'hip_hip_hurray', 'insight_out']) : null;

        return [
            'name' => $this->faker->sentence(3),
            'description' => $this->faker->sentence(),
            'type' => $type,
            'branch' => $branch,
            'program' => $program,
            'price' => $this->faker->randomFloat(2, 500000, 2000000),
            'commission_rate' => $this->faker->randomFloat(2, 10, 20),
            'is_active' => true,
        ];
    }

    /**
     * Indicate that the program is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}