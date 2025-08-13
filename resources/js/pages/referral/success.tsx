import React from 'react';
import { Head, Link } from '@inertiajs/react';

interface Props {
    referral: {
        id: number;
        customer_name: string;
        customer_email: string;
        referral_code: string;
        affiliate: {
            name: string;
            email: string;
        };
        program: {
            name: string;
            type: string;
            branch?: string;
            program?: string;
            price: number;
        };
    };
    [key: string]: unknown;
}

export default function ReferralSuccess({ referral }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getBranchLabel = (branch?: string) => {
        if (!branch) return null;
        switch (branch) {
            case 'malang': return 'Malang';
            case 'sidoarjo': return 'Sidoarjo';
            case 'nganjuk': return 'Nganjuk';
            default: return branch;
        }
    };

    const getProgramLabel = (program?: string) => {
        if (!program) return null;
        switch (program) {
            case 'hompimpa': return 'Hompimpa (SD)';
            case 'cilukba': return 'Cilukba (Pre-school)';
            case 'hip_hip_hurray': return 'Hip Hip Hurray (SMP)';
            case 'insight_out': return 'Insight Out (SMA)';
            default: return program;
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'online': return '💻 Online Course';
            case 'offline': return '🏫 Offline Course';
            case 'rombongan': return '👥 Group Course';
            default: return type;
        }
    };

    return (
        <>
            <Head title="Enrollment Submitted - English Booster" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
                {/* Header */}
                <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center space-x-3">
                            <div className="text-2xl">🎓</div>
                            <h1 className="text-xl font-bold text-gray-900">English Booster</h1>
                            <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                Enrollment Success
                            </div>
                        </div>
                    </div>
                </header>

                {/* Success Content */}
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
                        {/* Success Icon */}
                        <div className="text-6xl mb-6">🎉</div>
                        
                        {/* Title */}
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            Enrollment Request Submitted!
                        </h1>
                        
                        {/* Message */}
                        <p className="text-lg text-gray-600 mb-8">
                            Thank you <strong>{referral.customer_name}</strong>! Your enrollment request has been successfully submitted.
                            Our team will contact you shortly to complete the enrollment process.
                        </p>

                        {/* Enrollment Details */}
                        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6 mb-8 text-left">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">📋 Enrollment Details</h2>
                            
                            <div className="space-y-3">
                                <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                    <span className="text-gray-600 text-sm">Program:</span>
                                    <span className="font-medium text-gray-900">{referral.program.name}</span>
                                </div>
                                
                                <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                    <span className="text-gray-600 text-sm">Type:</span>
                                    <span className="font-medium text-gray-900">{getTypeLabel(referral.program.type)}</span>
                                </div>
                                
                                {referral.program.branch && (
                                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                        <span className="text-gray-600 text-sm">Location:</span>
                                        <span className="font-medium text-gray-900">📍 {getBranchLabel(referral.program.branch)}</span>
                                    </div>
                                )}
                                
                                {referral.program.program && (
                                    <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                        <span className="text-gray-600 text-sm">Program:</span>
                                        <span className="font-medium text-gray-900">🎓 {getProgramLabel(referral.program.program)}</span>
                                    </div>
                                )}
                                
                                <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                    <span className="text-gray-600 text-sm">Email:</span>
                                    <span className="font-medium text-gray-900">{referral.customer_email}</span>
                                </div>
                                
                                <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg">
                                    <span className="text-gray-600 text-sm">Program Fee:</span>
                                    <span className="font-medium text-blue-600 text-lg">{formatCurrency(referral.program.price)}</span>
                                </div>
                                
                                <div className="flex items-center justify-between py-2 px-3 bg-blue-100 rounded-lg border border-blue-200">
                                    <span className="text-blue-700 text-sm">Referral Code:</span>
                                    <span className="font-mono font-medium text-blue-800">{referral.referral_code}</span>
                                </div>
                            </div>
                        </div>

                        {/* Next Steps */}
                        <div className="bg-blue-50 rounded-lg p-6 mb-8 border border-blue-200">
                            <h3 className="text-lg font-semibold text-blue-900 mb-4">📞 What happens next?</h3>
                            <div className="text-sm text-blue-800 text-left space-y-2">
                                <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                                    <span>Our admission team will review your enrollment request</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                                    <span>You'll receive a confirmation email with payment instructions</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                                    <span>Complete payment to secure your spot in the program</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                                    <span>Start your English learning journey! 🚀</span>
                                </div>
                            </div>
                        </div>

                        {/* Referral Appreciation */}
                        <div className="bg-green-50 rounded-lg p-6 mb-8 border border-green-200">
                            <h3 className="text-lg font-semibold text-green-900 mb-2">🤝 Referred by {referral.affiliate.name}</h3>
                            <p className="text-sm text-green-700">
                                You were referred by one of our trusted affiliate partners. Thanks to their recommendation, 
                                you're now on your way to improving your English skills with our quality programs!
                            </p>
                        </div>

                        {/* Contact Information */}
                        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">📧 Need Help?</h3>
                            <div className="text-sm text-gray-700 space-y-2">
                                <p><strong>Email:</strong> admin@englishbooster.com</p>
                                <p><strong>Phone:</strong> +62 812-3456-7890</p>
                                <p><strong>WhatsApp:</strong> +62 812-3456-7890</p>
                                <p className="text-xs text-gray-500 mt-3">
                                    Our support team is available Monday to Friday, 9:00 AM - 6:00 PM (WIB)
                                </p>
                            </div>
                        </div>

                        {/* Home Button */}
                        <div className="mt-8">
                            <Link
                                href={route('home')}
                                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                            >
                                🏠 Back to Home
                            </Link>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center mt-12 py-8">
                        <div className="text-2xl mb-2">🎓</div>
                        <h3 className="font-bold text-gray-900 mb-2">English Booster</h3>
                        <p className="text-gray-600 text-sm">
                            Empowering English learners across Indonesia
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}