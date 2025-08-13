<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReferralManagementController extends Controller
{
    /**
     * Display all referrals.
     */
    public function index()
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $referrals = Referral::with(['affiliate', 'program'])
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/referrals', [
            'referrals' => $referrals,
        ]);
    }

    /**
     * Update referral status.
     */
    public function update(Referral $referral, Request $request)
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $request->validate([
            'status' => 'required|in:pending,enrolled,cancelled',
        ]);

        $updateData = ['status' => $request->status];

        if ($request->status === 'enrolled') {
            $updateData['enrolled_at'] = now();
            $updateData['commission_amount'] = $referral->program->calculateCommission();
        } elseif ($request->status === 'cancelled') {
            $updateData['enrolled_at'] = null;
            $updateData['commission_amount'] = null;
        }

        $referral->update($updateData);

        return redirect()->back()->with('success', 'Referral status updated successfully.');
    }
}