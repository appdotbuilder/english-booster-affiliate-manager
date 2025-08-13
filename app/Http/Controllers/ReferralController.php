<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreReferralRequest;
use App\Models\Program;
use App\Models\Referral;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReferralController extends Controller
{
    /**
     * Show the public referral form.
     */
    public function show($referralCode)
    {
        // Find the referral by code to get the program
        $referral = Referral::where('referral_code', $referralCode)->first();
        
        if (!$referral) {
            abort(404, 'Invalid referral code.');
        }

        $program = $referral->program;

        return Inertia::render('referral/form', [
            'referralCode' => $referralCode,
            'program' => $program,
        ]);
    }

    /**
     * Store a new referral from public form.
     */
    public function store(StoreReferralRequest $request)
    {
        $referralCode = $request->validated()['referral_code'];
        
        // Find existing referral by code to get affiliate and program
        $originalReferral = Referral::where('referral_code', $referralCode)->first();
        
        if (!$originalReferral) {
            return redirect()->back()->withErrors(['referral_code' => 'Invalid referral code.']);
        }

        // Create new referral for this customer
        $referral = Referral::create([
            'affiliate_id' => $originalReferral->affiliate_id,
            'program_id' => $originalReferral->program_id,
            'referral_code' => Referral::generateReferralCode(), // Generate new code for this specific referral
            'customer_name' => $request->validated()['customer_name'],
            'customer_email' => $request->validated()['customer_email'],
            'customer_phone' => $request->validated()['customer_phone'] ?? null,
            'status' => 'pending',
        ]);

        return Inertia::render('referral/success', [
            'referral' => $referral->load(['program', 'affiliate']),
        ]);
    }


}