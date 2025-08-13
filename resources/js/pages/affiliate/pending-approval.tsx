import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';

interface Props {
    affiliate: {
        id: number;
        name: string;
        email: string;
        status: string;
        created_at: string;
    };
    [key: string]: unknown;
}

export default function PendingApproval({ affiliate }: Props) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <AppLayout title="Account Pending Approval">
            <Head title="Pending Approval - English Booster" />
            
            <div className="min-h-screen flex items-center justify-center p-6">
                <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-8 text-center">
                    {/* Icon */}
                    <div className="text-6xl mb-6">⏳</div>
                    
                    {/* Title */}
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Account Pending Approval
                    </h1>
                    
                    {/* Message */}
                    <div className="space-y-4 text-gray-600 dark:text-gray-400">
                        <p>
                            Hi <strong className="text-gray-900 dark:text-white">{affiliate.name}</strong>! 👋
                        </p>
                        
                        <p>
                            Your affiliate account has been successfully created and is currently under review by our admin team.
                        </p>
                        
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                            <div className="text-blue-600 dark:text-blue-400 text-sm">
                                <p><strong>Account Details:</strong></p>
                                <p>Email: {affiliate.email}</p>
                                <p>Registered: {formatDate(affiliate.created_at)}</p>
                                <p>Status: <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full text-xs font-medium">Pending Review</span></p>
                            </div>
                        </div>
                        
                        <p>
                            Once approved, you'll be able to:
                        </p>
                        
                        <div className="text-left space-y-2">
                            <div className="flex items-center space-x-2">
                                <span className="text-green-500">✅</span>
                                <span className="text-sm">Generate referral links for English Booster programs</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-green-500">✅</span>
                                <span className="text-sm">Track your referrals and commission earnings</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-green-500">✅</span>
                                <span className="text-sm">Access your personal affiliate dashboard</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-green-500">✅</span>
                                <span className="text-sm">Earn up to 18% commission on successful enrollments</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Status Timeline */}
                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex flex-col items-center space-y-1">
                                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs">✓</span>
                                </div>
                                <span className="text-green-600 dark:text-green-400 font-medium">Registered</span>
                            </div>
                            
                            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 mx-4"></div>
                            
                            <div className="flex flex-col items-center space-y-1">
                                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center animate-pulse">
                                    <span className="text-white text-xs">⏳</span>
                                </div>
                                <span className="text-yellow-600 dark:text-yellow-400 font-medium">Under Review</span>
                            </div>
                            
                            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600 mx-4"></div>
                            
                            <div className="flex flex-col items-center space-y-1">
                                <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                                    <span className="text-gray-500 text-xs">✓</span>
                                </div>
                                <span className="text-gray-500 dark:text-gray-400">Approved</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
                        <p>
                            📧 You'll receive an email notification once your account is approved.
                        </p>
                        <p className="mt-2">
                            Questions? Contact us at admin@englishbooster.com
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}