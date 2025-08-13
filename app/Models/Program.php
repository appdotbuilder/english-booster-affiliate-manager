<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Program
 *
 * @property int $id
 * @property string $name
 * @property string|null $description
 * @property string $type
 * @property string|null $branch
 * @property string|null $program
 * @property float $price
 * @property float $commission_rate
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Referral> $referrals
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Program newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Program newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Program query()
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereBranch($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereProgram($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program wherePrice($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereCommissionRate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Program active()
 * @method static \Database\Factories\ProgramFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Program extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
        'type',
        'branch',
        'program',
        'price',
        'commission_rate',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'commission_rate' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    /**
     * Get the referrals for the program.
     */
    public function referrals(): HasMany
    {
        return $this->hasMany(Referral::class);
    }

    /**
     * Scope a query to only include active programs.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Calculate commission amount for this program.
     */
    public function calculateCommission(): float
    {
        return ($this->price * $this->commission_rate) / 100;
    }

    /**
     * Get formatted program type.
     */
    public function getTypeLabel(): string
    {
        return match($this->type) {
            'online' => 'Online',
            'offline' => 'Offline',
            'rombongan' => 'Rombongan (Group)',
            default => ucfirst($this->type)
        };
    }

    /**
     * Get formatted branch name.
     */
    public function getBranchLabel(): ?string
    {
        if (!$this->branch) return null;
        
        return match($this->branch) {
            'malang' => 'Malang',
            'sidoarjo' => 'Sidoarjo',
            'nganjuk' => 'Nganjuk',
            default => ucfirst($this->branch)
        };
    }

    /**
     * Get formatted program name.
     */
    public function getProgramLabel(): ?string
    {
        if (!$this->program) return null;
        
        return match($this->program) {
            'hompimpa' => 'Hompimpa (SD)',
            'cilukba' => 'Cilukba (Pre-school)',
            'hip_hip_hurray' => 'Hip Hip Hurray (SMP)',
            'insight_out' => 'Insight Out (SMA)',
            default => ucfirst($this->program)
        };
    }
}