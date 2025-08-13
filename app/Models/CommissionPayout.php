<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\CommissionPayout
 *
 * @property int $id
 * @property int $affiliate_id
 * @property float $amount
 * @property string $status
 * @property string|null $description
 * @property \Illuminate\Support\Carbon|null $paid_at
 * @property string|null $payment_method
 * @property string|null $payment_reference
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $affiliate
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout query()
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereAffiliateId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereAmount($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout wherePaidAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout wherePaymentMethod($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout wherePaymentReference($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|CommissionPayout paid()
 * @method static \Database\Factories\CommissionPayoutFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class CommissionPayout extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'affiliate_id',
        'amount',
        'status',
        'description',
        'paid_at',
        'payment_method',
        'payment_reference',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'amount' => 'decimal:2',
        'paid_at' => 'datetime',
    ];

    /**
     * Get the affiliate that owns the payout.
     */
    public function affiliate(): BelongsTo
    {
        return $this->belongsTo(User::class, 'affiliate_id');
    }

    /**
     * Scope a query to only include paid payouts.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePaid($query)
    {
        return $query->where('status', 'paid');
    }

    /**
     * Get formatted status.
     */
    public function getStatusLabel(): string
    {
        return match($this->status) {
            'pending' => 'Pending',
            'paid' => 'Paid',
            'cancelled' => 'Cancelled',
            default => ucfirst($this->status)
        };
    }
}