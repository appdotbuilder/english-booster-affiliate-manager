<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Program;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page.
     */
    public function index()
    {
        // If user is authenticated, redirect to appropriate dashboard
        if (Auth::check()) {
            $user = Auth::user();
            
            if ($user->isAdmin()) {
                return redirect()->route('admin.dashboard');
            } elseif ($user->isAffiliate()) {
                return redirect()->route('affiliate.dashboard');
            }
        }

        // Show welcome page for non-authenticated users
        $totalAffiliates = User::affiliates()->approved()->count();
        $totalReferrals = Referral::where('status', 'enrolled')->count();
        $totalPrograms = Program::active()->count();

        return Inertia::render('welcome', [
            'stats' => [
                'totalAffiliates' => $totalAffiliates,
                'totalReferrals' => $totalReferrals,
                'totalPrograms' => $totalPrograms,
            ],
        ]);
    }
}