import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';

interface Props {
    stats: {
        totalAffiliates: number;
        approvedAffiliates: number;
        pendingAffiliates: number;
        totalReferrals: number;
        enrolledReferrals: number;
        totalCommissions: number;
        totalRevenue: number;
    };
    recentReferrals: Array<{
        id: number;
        customer_name: string;
        customer_email: string;
        status: string;
        commission_amount?: number;
        created_at: string;
        affiliate: {
            name: string;
            email: string;
        };
        program: {
            name: string;
            type: string;
            branch?: string;
            price: number;
        };
    }>;
    [key: string]: unknown;
}

export default function AdminDashboard({ stats, recentReferrals }: Props) {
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
        <AppLayout title="Admin Dashboard">
            <Head title="Admin Dashboard - English Booster" />
            
            <div className="space-y-6 p-6">
                {/* Welcome Header */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">
                        Admin Dashboard 👨‍💼
                    </h1>
                    <p className="text-purple-100">
                        Monitor affiliate performance, manage referrals, and oversee the English Booster affiliate system.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Affiliate Stats */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">👥</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Affiliates</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAffiliates}</p>
                                <p className="text-xs text-green-600 dark:text-green-400">
                                    {stats.approvedAffiliates} approved • {stats.pendingAffiliates} pending
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">📊</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Referrals</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalReferrals}</p>
                                <p className="text-xs text-green-600 dark:text-green-400">
                                    {stats.enrolledReferrals} enrolled
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">💰</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Commissions</p>
                                <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalCommissions)}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Paid to affiliates
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <div className="text-3xl mr-4">💎</div>
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
                                <p className="text-2xl font-bold text-blue-600">{formatCurrency(stats.totalRevenue)}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    From enrollments
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📈 Conversion Rate</h3>
                        <div className="text-3xl font-bold text-green-600 mb-2">
                            {stats.totalReferrals > 0 ? Math.round((stats.enrolledReferrals / stats.totalReferrals) * 100) : 0}%
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Referrals to enrollment conversion
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">💵 Avg Commission</h3>
                        <div className="text-3xl font-bold text-blue-600 mb-2">
                            {stats.enrolledReferrals > 0 ? formatCurrency(stats.totalCommissions / stats.enrolledReferrals) : formatCurrency(0)}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Per successful enrollment
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📊 Commission Rate</h3>
                        <div className="text-3xl font-bold text-purple-600 mb-2">
                            {stats.totalRevenue > 0 ? Math.round((stats.totalCommissions / stats.totalRevenue) * 100) : 0}%
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Of total revenue
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">⚡ Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <a
                            href="/admin/affiliates"
                            className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">👥</div>
                            <div>
                                <p className="font-medium text-blue-900 dark:text-blue-100">Manage Affiliates</p>
                                <p className="text-sm text-blue-600 dark:text-blue-300">Approve/reject affiliates</p>
                            </div>
                        </a>

                        <a
                            href="/admin/referrals"
                            className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">📋</div>
                            <div>
                                <p className="font-medium text-green-900 dark:text-green-100">View Referrals</p>
                                <p className="text-sm text-green-600 dark:text-green-300">Track all referrals</p>
                            </div>
                        </a>

                        <a
                            href="/admin/programs"
                            className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">📚</div>
                            <div>
                                <p className="font-medium text-purple-900 dark:text-purple-100">Manage Programs</p>
                                <p className="text-sm text-purple-600 dark:text-purple-300">Update commission rates</p>
                            </div>
                        </a>

                        <a
                            href="/settings"
                            className="flex items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
                        >
                            <div className="text-2xl mr-3">⚙️</div>
                            <div>
                                <p className="font-medium text-orange-900 dark:text-orange-100">System Settings</p>
                                <p className="text-sm text-orange-600 dark:text-orange-300">Configure system</p>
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
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Affiliate</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Program</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Status</th>
                                        <th className="text-left py-3 font-medium text-gray-900 dark:text-white">Revenue</th>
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
                                                    <p className="font-medium text-gray-900 dark:text-white">{referral.affiliate.name}</p>
                                                    <p className="text-gray-500 dark:text-gray-400 text-xs">{referral.affiliate.email}</p>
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
                                                    {referral.status === 'enrolled' ? formatCurrency(referral.program.price) : '-'}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <span className="font-medium text-green-600">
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
                            <div className="text-6xl mb-4">📋</div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No referrals yet</h3>
                            <p className="text-gray-500 dark:text-gray-400">
                                Referrals will appear here once affiliates start generating leads.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}