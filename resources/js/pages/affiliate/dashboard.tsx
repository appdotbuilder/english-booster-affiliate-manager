import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';

interface Props {
    affiliate: {
        id: number;
        name: string;
        email: string;
        status: string;
        phone?: string;
        address?: string;
    };
    stats: {
        totalReferrals: number;
        enrolledReferrals: number;
        pendingReferrals: number;
        totalCommissions: number;
    };
    recentReferrals: Array<{
        id: number;
        customer_name: string;
        customer_email: string;
        status: string;
        commission_amount?: number;
        created_at: string;
        program: {
            name: string;
            type: string;
            branch?: string;
            program?: string;
        };
    }>;
    [key: string]: unknown;
}

export default function AffiliateDashboard({ affiliate, stats, recentReferrals }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    const getStatusBadge = (status: string) => {
        const baseClasses = "px-2 py-1 text-xs font-medium rounded-full";
        switch (status) {
            case 'enrolled':
                return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
            case 'pending':
                return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
            case 'cancelled':
                return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
            default:
                return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200`;
        }
    };

    return (
        <AppLayout title="Affiliate Dashboard">
            <Head title="Affiliate Dashboard - English Booster" />
            
            <div className="space-y-6 p-6">
                {/* Welcome Header */}
                <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">
                        Welcome back, {affiliate.name}! 👋
                    </h1>
                    <p className="text-blue-100">
                        Track your referrals and commissions from your affiliate dashboard.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">📊</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Referrals</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalReferrals}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">✅</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enrolled</p>
                                <p className="text-2xl font-bold text-green-600">{stats.enrolledReferrals}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">⏳</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                <p className="text-2xl font-bold text-yellow-600">{stats.pendingReferrals}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">💰</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Commissions</p>
                                <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalCommissions)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">🚀 Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <a
                            href="/affiliate/referral-links"
                            className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">🔗</div>
                            <div>
                                <p className="font-medium text-blue-900 dark:text-blue-100">Generate Referral Links</p>
                                <p className="text-sm text-blue-600 dark:text-blue-300">Create custom referral links</p>
                            </div>
                        </a>

                        <a
                            href="/affiliate/referrals"
                            className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">👥</div>
                            <div>
                                <p className="font-medium text-green-900 dark:text-green-100">View All Referrals</p>
                                <p className="text-sm text-green-600 dark:text-green-300">Track referral status</p>
                            </div>
                        </a>

                        <a
                            href="/affiliate/commissions"
                            className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">💸</div>
                            <div>
                                <p className="font-medium text-purple-900 dark:text-purple-100">Commission History</p>
                                <p className="text-sm text-purple-600 dark:text-purple-300">View earnings & payouts</p>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Recent Referrals */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📋 Recent Referrals</h2>
                    
                    {recentReferrals.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Customer</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Program</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Status</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Commission</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentReferrals.map((referral) => (
                                        <tr key={referral.id} className="border-b border-gray-100 dark:border-gray-700">
                                            <td className="py-3">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{referral.customer_name}</p>
                                                    <p className="text-gray-500 dark:text-gray-400 text-xs">{referral.customer_email}</p>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{referral.program.name}</p>
                                                    {referral.program.branch && (
                                                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                                                            {referral.program.branch.charAt(0).toUpperCase() + referral.program.branch.slice(1)}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <span className={getStatusBadge(referral.status)}>
                                                    {referral.status.charAt(0).toUpperCase() + referral.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <span className="font-medium text-gray-900 dark:text-white">
                                                    {referral.commission_amount ? formatCurrency(referral.commission_amount) : '-'}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <span className="text-gray-500 dark:text-gray-400">
                                                    {formatDate(referral.created_at)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🎯</div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No referrals yet</h3>
                            <p className="text-gray-500 dark:text-gray-400 mb-4">
                                Start earning commissions by generating your first referral link!
                            </p>
                            <a
                                href="/affiliate/referral-links"
                                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                🚀 Generate Referral Link
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}