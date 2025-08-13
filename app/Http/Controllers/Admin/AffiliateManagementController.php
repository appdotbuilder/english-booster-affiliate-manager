<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AffiliateManagementController extends Controller
{
    /**
     * Display the affiliate management.
     */
    public function index()
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $affiliates = User::affiliates()
            ->withCount('referrals')
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/affiliates', [
            'affiliates' => $affiliates,
        ]);
    }

    /**
     * Update affiliate status to approved.
     */
    public function update(User $affiliate, Request $request)
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $request->validate([
            'action' => 'required|in:approve,reject',
        ]);

        $status = $request->action === 'approve' ? 'approved' : 'rejected';
        $affiliate->update(['status' => $status]);

        $message = $request->action === 'approve' ? 'Affiliate approved successfully.' : 'Affiliate rejected.';

        return redirect()->back()->with('success', $message);
    }
}