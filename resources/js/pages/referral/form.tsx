import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';

interface Props {
    referralCode: string;
    program: {
        id: number;
        name: string;
        description?: string;
        type: string;
        branch?: string;
        program?: string;
        price: number;
        commission_rate: number;
    } | null;
    [key: string]: unknown;
}

interface ReferralFormData {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    referral_code: string;
    [key: string]: string;
}

export default function ReferralForm({ referralCode, program }: Props) {
    const { data, setData, post, processing, errors } = useForm<ReferralFormData>({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        referral_code: referralCode,
    });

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('referral.store'));
    };

    return (
        <>
            <Head title={`Enroll in ${program?.name || 'English Course'} - English Booster`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center space-x-3">
                            <div className="text-2xl">🎓</div>
                            <h1 className="text-xl font-bold text-gray-900">English Booster</h1>
                            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                                Referral Enrollment
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Program Information */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                            <div className="text-center mb-6">
                                <div className="text-4xl mb-3">🌟</div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    {program ? program.name : 'English Course Program'}
                                </h2>
                                <p className="text-gray-600">
                                    You've been referred to this amazing English learning program!
                                </p>
                            </div>

                            {program && (
                                <div className="space-y-4">
                                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                        <div className="text-center">
                                            <div className="text-3xl font-bold text-blue-600 mb-1">
                                                {formatCurrency(program.price)}
                                            </div>
                                            <p className="text-sm text-blue-700">Program Fee</p>
                                        </div>
                                    </div>

                                    {program.description && (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <h3 className="font-semibold text-gray-900 mb-2">📋 Program Description</h3>
                                            <p className="text-gray-700 text-sm">{program.description}</p>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 gap-3">
                                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <span className="text-gray-600 text-sm">Type:</span>
                                            <span className="font-medium text-gray-900">{getTypeLabel(program.type)}</span>
                                        </div>

                                        {program.branch && (
                                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                <span className="text-gray-600 text-sm">Location:</span>
                                                <span className="font-medium text-gray-900">📍 {getBranchLabel(program.branch)}</span>
                                            </div>
                                        )}

                                        {program.program && (
                                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                <span className="text-gray-600 text-sm">Program:</span>
                                                <span className="font-medium text-gray-900">🎓 {getProgramLabel(program.program)}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                        <div className="text-center">
                                            <div className="text-green-600 text-sm mb-2">✨ Special Benefits</div>
                                            <ul className="text-sm text-green-700 space-y-1 text-left">
                                                <li className="flex items-center space-x-2">
                                                    <span className="text-green-500">✓</span>
                                                    <span>Expert native English instructors</span>
                                                </li>
                                                <li className="flex items-center space-x-2">
                                                    <span className="text-green-500">✓</span>
                                                    <span>Interactive learning materials</span>
                                                </li>
                                                <li className="flex items-center space-x-2">
                                                    <span className="text-green-500">✓</span>
                                                    <span>Progress tracking & certificates</span>
                                                </li>
                                                <li className="flex items-center space-x-2">
                                                    <span className="text-green-500">✓</span>
                                                    <span>Flexible learning schedule</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Enrollment Form */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                            <div className="text-center mb-6">
                                <div className="text-3xl mb-2">📝</div>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">
                                    Enrollment Form
                                </h2>
                                <p className="text-gray-600 text-sm">
                                    Fill in your details to get started with your English learning journey!
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label htmlFor="customer_name" className="text-sm font-medium text-gray-700">
                                        Full Name *
                                    </Label>
                                    <Input
                                        id="customer_name"
                                        type="text"
                                        required
                                        value={data.customer_name}
                                        onChange={(e) => setData('customer_name', e.target.value)}
                                        disabled={processing}
                                        placeholder="Enter your full name"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.customer_name} />
                                </div>

                                <div>
                                    <Label htmlFor="customer_email" className="text-sm font-medium text-gray-700">
                                        Email Address *
                                    </Label>
                                    <Input
                                        id="customer_email"
                                        type="email"
                                        required
                                        value={data.customer_email}
                                        onChange={(e) => setData('customer_email', e.target.value)}
                                        disabled={processing}
                                        placeholder="your.email@example.com"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.customer_email} />
                                </div>

                                <div>
                                    <Label htmlFor="customer_phone" className="text-sm font-medium text-gray-700">
                                        Phone Number
                                    </Label>
                                    <Input
                                        id="customer_phone"
                                        type="tel"
                                        value={data.customer_phone}
                                        onChange={(e) => setData('customer_phone', e.target.value)}
                                        disabled={processing}
                                        placeholder="081234567890"
                                        className="mt-1"
                                    />
                                    <InputError message={errors.customer_phone} />
                                </div>

                                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                    <div className="text-xs text-blue-600 mb-1">Referral Code:</div>
                                    <div className="font-mono text-sm font-medium text-blue-800">{referralCode}</div>
                                </div>

                                <Button 
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                                >
                                    {processing ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        '🚀 Submit Enrollment Request'
                                    )}
                                </Button>

                                <div className="text-xs text-gray-500 text-center">
                                    By submitting this form, you agree to be contacted by English Booster regarding your enrollment.
                                    Your information will be used to process your enrollment and provide you with course updates.
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center mt-12 py-8 border-t border-gray-200">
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