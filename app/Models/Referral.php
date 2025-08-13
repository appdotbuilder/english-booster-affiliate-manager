<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\Referral
 *
 * @property int $id
 * @property int $affiliate_id
 * @property int $program_id
 * @property string $referral_code
 * @property string $customer_name
 * @property string $customer_email
 * @property string|null $customer_phone
 * @property string $status
 * @property float|null $commission_amount
 * @property \Illuminate\Support\Carbon|null $enrolled_at
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $affiliate
 * @property-read \App\Models\Program $program
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Referral newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Referral newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Referral query()
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereAffiliateId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereProgramId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereReferralCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereCustomerName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereCustomerEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereCustomerPhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereCommissionAmount($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereEnrolledAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Referral enrolled()
 * @method static \Database\Factories\ReferralFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Referral extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'affiliate_id',
        'program_id',
        'referral_code',
        'customer_name',
        'customer_email',
        'customer_phone',
        'status',
        'commission_amount',
        'enrolled_at',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'commission_amount' => 'decimal:2',
        'enrolled_at' => 'datetime',
    ];

    /**
     * Get the affiliate that owns the referral.
     */
    public function affiliate(): BelongsTo
    {
        return $this->belongsTo(User::class, 'affiliate_id');
    }

    /**
     * Get the program that the referral is for.
     */
    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class);
    }

    /**
     * Scope a query to only include enrolled referrals.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeEnrolled($query)
    {
        return $query->where('status', 'enrolled');
    }

    /**
     * Get formatted status.
     */
    public function getStatusLabel(): string
    {
        return match($this->status) {
            'pending' => 'Pending',
            'enrolled' => 'Enrolled',
            'cancelled' => 'Cancelled',
            default => ucfirst($this->status)
        };
    }

    /**
     * Generate a unique referral code.
     */
    public static function generateReferralCode(): string
    {
        do {
            $code = 'EB' . strtoupper(substr(hash('sha256', uniqid((string)random_int(1000000, 9999999), true)), 0, 8));
        } while (self::where('referral_code', $code)->exists());

        return $code;
    }
}