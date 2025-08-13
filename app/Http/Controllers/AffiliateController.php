<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Program;
use App\Models\Referral;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AffiliateController extends Controller
{
    /**
     * Display the affiliate dashboard.
     */
    public function index()
    {
        $affiliate = Auth::user();
        
        if (!$affiliate->isAffiliate()) {
            abort(403, 'Access denied. Affiliate role required.');
        }

        if (!$affiliate->isApproved()) {
            return Inertia::render('affiliate/pending-approval', [
                'affiliate' => $affiliate
            ]);
        }

        $totalReferrals = $affiliate->referrals()->count();
        $enrolledReferrals = $affiliate->referrals()->where('status', 'enrolled')->count();
        $pendingReferrals = $affiliate->referrals()->where('status', 'pending')->count();
        $totalCommissions = $affiliate->referrals()->where('status', 'enrolled')->sum('commission_amount');

        $recentReferrals = $affiliate->referrals()
            ->with('program')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('affiliate/dashboard', [
            'affiliate' => $affiliate,
            'stats' => [
                'totalReferrals' => $totalReferrals,
                'enrolledReferrals' => $enrolledReferrals,
                'pendingReferrals' => $pendingReferrals,
                'totalCommissions' => $totalCommissions,
            ],
            'recentReferrals' => $recentReferrals,
        ]);
    }

    /**
     * Show the form for creating a new resource (referral links page).
     */
    public function create()
    {
        $affiliate = Auth::user();
        
        if (!$affiliate->isAffiliate() || !$affiliate->isApproved()) {
            abort(403, 'Access denied.');
        }

        $programs = Program::active()->get();

        return Inertia::render('affiliate/referral-links', [
            'programs' => $programs,
        ]);
    }

    /**
     * Display the specified resource (referrals list).
     */
    public function show()
    {
        $affiliate = Auth::user();
        
        if (!$affiliate->isAffiliate() || !$affiliate->isApproved()) {
            abort(403, 'Access denied.');
        }

        $referrals = $affiliate->referrals()
            ->with('program')
            ->latest()
            ->paginate(20);

        return Inertia::render('affiliate/referrals', [
            'referrals' => $referrals,
        ]);
    }

    /**
     * Show the form for editing the specified resource (commissions).
     */
    public function edit()
    {
        $affiliate = Auth::user();
        
        if (!$affiliate->isAffiliate() || !$affiliate->isApproved()) {
            abort(403, 'Access denied.');
        }

        $payouts = $affiliate->commissionPayouts()
            ->latest()
            ->paginate(20);

        $totalEarned = $affiliate->referrals()->where('status', 'enrolled')->sum('commission_amount');
        $totalPaid = $affiliate->commissionPayouts()->where('status', 'paid')->sum('amount');
        $pendingAmount = $totalEarned - $totalPaid;

        return Inertia::render('affiliate/commissions', [
            'payouts' => $payouts,
            'stats' => [
                'totalEarned' => $totalEarned,
                'totalPaid' => $totalPaid,
                'pendingAmount' => $pendingAmount,
            ],
        ]);
    }

    /**
     * Generate referral link for affiliate.
     */
    public function store(Request $request)
    {
        $request->validate([
            'program_id' => 'required|exists:programs,id',
        ]);

        $affiliate = auth()->user();
        
        if (!$affiliate->isAffiliate() || !$affiliate->isApproved()) {
            abort(403, 'Access denied.');
        }

        $referralCode = Referral::generateReferralCode();

        // Create a placeholder referral for tracking the link
        Referral::create([
            'affiliate_id' => $affiliate->id,
            'program_id' => $request->program_id,
            'referral_code' => $referralCode,
            'customer_name' => 'Placeholder',
            'customer_email' => 'placeholder@example.com',
            'status' => 'pending',
        ]);

        $referralLink = route('referral.show', $referralCode);

        return response()->json([
            'referralCode' => $referralCode,
            'referralLink' => $referralLink,
        ]);
    }
}