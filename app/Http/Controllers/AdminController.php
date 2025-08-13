<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Program;
use App\Models\Referral;
use App\Models\CommissionPayout;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied. Admin role required.');
        }

        $totalAffiliates = User::affiliates()->count();
        $approvedAffiliates = User::affiliates()->approved()->count();
        $pendingAffiliates = User::affiliates()->where('status', 'pending')->count();
        $totalReferrals = Referral::count();
        $enrolledReferrals = Referral::where('status', 'enrolled')->count();
        $totalCommissions = Referral::where('status', 'enrolled')->sum('commission_amount');
        $totalRevenue = Referral::where('status', 'enrolled')->with('program')->get()->sum(function ($referral) {
            return $referral->program->price;
        });

        $recentReferrals = Referral::with(['affiliate', 'program'])
            ->latest()
            ->take(10)
            ->get();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'totalAffiliates' => $totalAffiliates,
                'approvedAffiliates' => $approvedAffiliates,
                'pendingAffiliates' => $pendingAffiliates,
                'totalReferrals' => $totalReferrals,
                'enrolledReferrals' => $enrolledReferrals,
                'totalCommissions' => $totalCommissions,
                'totalRevenue' => $totalRevenue,
            ],
            'recentReferrals' => $recentReferrals,
        ]);
    }


}