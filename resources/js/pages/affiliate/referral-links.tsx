import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/components/layouts/app-layout';

interface Props {
    programs: Array<{
        id: number;
        name: string;
        description?: string;
        type: string;
        branch?: string;
        program?: string;
        price: number;
        commission_rate: number;
    }>;
    [key: string]: unknown;
}

export default function ReferralLinks({ programs }: Props) {
    const [selectedProgram, setSelectedProgram] = useState<number | null>(null);
    const [generatedLink, setGeneratedLink] = useState<string>('');
    const [generatedCode, setGeneratedCode] = useState<string>('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const calculateCommission = (price: number, rate: number) => {
        return (price * rate) / 100;
    };

    const generateLink = async () => {
        if (!selectedProgram) return;

        setIsGenerating(true);
        
        try {
            const response = await fetch('/affiliate/generate-link', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content || '',
                },
                body: JSON.stringify({
                    program_id: selectedProgram,
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setGeneratedLink(data.referralLink);
                setGeneratedCode(data.referralCode);
            } else {
                alert('Failed to generate referral link. Please try again.');
            }
        } catch (error) {
            console.error('Error generating link:', error);
            alert('Failed to generate referral link. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const copyToClipboard = async () => {
        if (generatedLink) {
            await navigator.clipboard.writeText(generatedLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const selectedProgramData = programs.find(p => p.id === selectedProgram);

    const groupedPrograms = programs.reduce((acc, program) => {
        if (!acc[program.type]) {
            acc[program.type] = [];
        }
        acc[program.type].push(program);
        return acc;
    }, {} as Record<string, typeof programs>);

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'online': return '💻 Online Programs';
            case 'offline': return '🏫 Offline Programs';
            case 'rombongan': return '👥 Group Programs';
            default: return type;
        }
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

    return (
        <AppLayout title="Referral Links">
            <Head title="Referral Links - English Booster" />
            
            <div className="space-y-6 p-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">
                        🔗 Generate Referral Links
                    </h1>
                    <p className="text-green-100">
                        Create custom referral links to share with potential students and start earning commissions.
                    </p>
                </div>

                {/* Link Generator */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        🎯 Select Program
                    </h2>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Choose a program to promote:
                            </label>
                            <Select 
                                value={selectedProgram?.toString() || ''} 
                                onValueChange={(value) => setSelectedProgram(parseInt(value))}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a program to generate referral link" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(groupedPrograms).map(([type, typePrograms]) => (
                                        <div key={type}>
                                            <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                                {getTypeLabel(type)}
                                            </div>
                                            {typePrograms.map((program) => (
                                                <SelectItem key={program.id} value={program.id.toString()}>
                                                    <div className="flex flex-col">
                                                        <span className="font-medium">{program.name}</span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatCurrency(program.price)} • {program.commission_rate}% commission
                                                            {program.branch && ` • ${getBranchLabel(program.branch)}`}
                                                        </span>
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </div>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {selectedProgramData && (
                            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                                    {selectedProgramData.name}
                                </h3>
                                {selectedProgramData.description && (
                                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                                        {selectedProgramData.description}
                                    </p>
                                )}
                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-600 dark:text-blue-400">💰 Price:</span>
                                        <span className="font-medium text-blue-900 dark:text-blue-100">
                                            {formatCurrency(selectedProgramData.price)}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-600 dark:text-blue-400">📊 Commission:</span>
                                        <span className="font-medium text-blue-900 dark:text-blue-100">
                                            {selectedProgramData.commission_rate}% = {formatCurrency(calculateCommission(selectedProgramData.price, selectedProgramData.commission_rate))}
                                        </span>
                                    </div>
                                    {selectedProgramData.branch && (
                                        <div className="flex items-center space-x-2">
                                            <span className="text-blue-600 dark:text-blue-400">📍 Location:</span>
                                            <span className="font-medium text-blue-900 dark:text-blue-100">
                                                {getBranchLabel(selectedProgramData.branch)}
                                            </span>
                                        </div>
                                    )}
                                    {selectedProgramData.program && (
                                        <div className="flex items-center space-x-2">
                                            <span className="text-blue-600 dark:text-blue-400">🎓 Program:</span>
                                            <span className="font-medium text-blue-900 dark:text-blue-100">
                                                {getProgramLabel(selectedProgramData.program)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <Button 
                            onClick={generateLink}
                            disabled={!selectedProgram || isGenerating}
                            className="w-full bg-blue-600 hover:bg-blue-700"
                        >
                            {isGenerating ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Generating Link...
                                </>
                            ) : (
                                <>🚀 Generate Referral Link</>
                            )}
                        </Button>
                    </div>
                </div>

                {/* Generated Link */}
                {generatedLink && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            ✅ Your Referral Link is Ready!
                        </h2>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Referral Code:
                                </label>
                                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm">
                                    {generatedCode}
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Referral Link:
                                </label>
                                <div className="flex items-center space-x-2">
                                    <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm break-all">
                                        {generatedLink}
                                    </div>
                                    <Button 
                                        onClick={copyToClipboard}
                                        variant="outline"
                                        className="shrink-0"
                                    >
                                        {copied ? '✅ Copied!' : '📋 Copy'}
                                    </Button>
                                </div>
                            </div>
                            
                            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                                <div className="text-green-800 dark:text-green-200 text-sm space-y-2">
                                    <p><strong>🎉 How to use this link:</strong></p>
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>Share this link with potential students via social media, WhatsApp, email, or any other channel</li>
                                        <li>When someone clicks the link and enrolls, you'll earn a commission</li>
                                        <li>Track all referrals and commissions from your dashboard</li>
                                        <li>You can generate as many links as you want for different programs</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Share Tips */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        💡 Marketing Tips
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                            <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
                                📱 Social Media
                            </h3>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                                Share your referral links on Instagram, Facebook, TikTok, or WhatsApp Status with compelling captions about English learning benefits.
                            </p>
                        </div>
                        
                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                            <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                                👥 Personal Network
                            </h3>
                            <p className="text-sm text-green-700 dark:text-green-300">
                                Reach out to friends, family, colleagues, or parents in your community who might be interested in English courses for their children.
                            </p>
                        </div>
                        
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                                📧 Email & Messages
                            </h3>
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                                Send personalized messages highlighting the quality of English Booster programs and the specific benefits for different age groups.
                            </p>
                        </div>
                        
                        <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                            <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">
                                🎯 Content Creation
                            </h3>
                            <p className="text-sm text-orange-700 dark:text-orange-300">
                                Create valuable content about English learning, study tips, or success stories, then naturally include your referral links.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}