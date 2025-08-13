<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProgramManagementController extends Controller
{
    /**
     * Display program management.
     */
    public function index()
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $programs = Program::withCount('referrals')
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/programs', [
            'programs' => $programs,
        ]);
    }

    /**
     * Update commission rate.
     */
    public function update(Program $program, Request $request)
    {
        $admin = Auth::user();
        
        if (!$admin->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $request->validate([
            'commission_rate' => 'required|numeric|min:0|max:100',
        ]);

        $program->update([
            'commission_rate' => $request->commission_rate,
        ]);

        return redirect()->back()->with('success', 'Commission rate updated successfully.');
    }
}