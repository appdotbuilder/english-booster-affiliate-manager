import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

interface Props {
    stats: {
        totalAffiliates: number;
        totalReferrals: number;
        totalPrograms: number;
    };
    [key: string]: unknown;
}

export default function Welcome({ stats }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="English Booster - Affiliate Management System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
                {/* Header */}
                <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 dark:bg-gray-800/90 dark:border-gray-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center space-x-2">
                                <div className="text-2xl">🎓</div>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">English Booster</h1>
                            </div>
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white font-medium transition-colors"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                        >
                                            Join as Affiliate
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center">
                        <div className="mb-8">
                            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                                🚀 Affiliate Management
                                <br />
                                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                    Made Simple
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                                Join the English Booster affiliate program and earn commissions by referring students to our premium English courses. 
                                Track your performance, manage referrals, and grow your income with our comprehensive platform.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg dark:bg-gray-800/80">
                                <div className="text-3xl mb-2">👥</div>
                                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalAffiliates}</div>
                                <div className="text-gray-600 dark:text-gray-300">Active Affiliates</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg dark:bg-gray-800/80">
                                <div className="text-3xl mb-2">🎯</div>
                                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalReferrals}</div>
                                <div className="text-gray-600 dark:text-gray-300">Successful Referrals</div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg dark:bg-gray-800/80">
                                <div className="text-3xl mb-2">📚</div>
                                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalPrograms}</div>
                                <div className="text-gray-600 dark:text-gray-300">Available Programs</div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        {!auth.user && (
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href={route('register')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
                                >
                                    🚀 Become an Affiliate
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 transition-all transform hover:scale-105 shadow-lg dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700"
                                >
                                    👋 Admin Login
                                </Link>
                            </div>
                        )}
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-white/50 dark:bg-gray-800/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                ✨ Why Choose English Booster?
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300">
                                Everything you need to succeed as an affiliate partner
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Feature 1 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">💰</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    High Commissions
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Earn up to 18% commission on successful referrals with transparent tracking and quick payouts.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">📊</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Real-time Dashboard
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Monitor your performance with detailed analytics, referral tracking, and commission reports.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">🎓</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Quality Programs
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Promote proven English courses for all ages: Pre-school, SD, SMP, and SMA students.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">🌐</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Multiple Locations
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Refer students to our branches in Malang, Sidoarjo, and Nganjuk, plus online programs.
                                </p>
                            </div>

                            {/* Feature 5 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">🔗</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Easy Referral Links
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Generate custom referral links instantly and share them across your network effortlessly.
                                </p>
                            </div>

                            {/* Feature 6 */}
                            <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800 hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-4">🛡️</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Trusted Platform
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Secure, reliable platform with admin approval process ensuring quality partnerships.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Programs Section */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                📚 Available Programs
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300">
                                Promote these amazing English courses and earn commissions
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                                <h3 className="text-2xl font-bold mb-4">🎯 Offline Programs</h3>
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-200">👶</span>
                                        <span>Cilukba (Pre-school)</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-200">🎒</span>
                                        <span>Hompimpa (SD Students)</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-200">📖</span>
                                        <span>Hip Hip Hurray (SMP Students)</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-blue-200">🎓</span>
                                        <span>Insight Out (SMA Students)</span>
                                    </div>
                                </div>
                                <p className="mt-4 text-blue-100">Available in Malang, Sidoarjo & Nganjuk</p>
                            </div>

                            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                                <h3 className="text-2xl font-bold mb-4">💻 Online & Group Programs</h3>
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-green-200">🌐</span>
                                        <span>Online English Courses</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-green-200">🏢</span>
                                        <span>Corporate Training</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-green-200">🤝</span>
                                        <span>School Partnerships</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-green-200">👥</span>
                                        <span>Rombongan (Group) Courses</span>
                                    </div>
                                </div>
                                <p className="mt-4 text-green-100">Higher commission rates for group referrals</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="text-2xl mb-4">🎓</div>
                        <h3 className="text-xl font-bold mb-2">English Booster</h3>
                        <p className="text-gray-400 mb-8">Empowering English learners across Indonesia</p>
                        
                        {!auth.user && (
                            <div className="mb-8">
                                <Link
                                    href={route('register')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                                >
                                    Start Your Affiliate Journey Today! 🚀
                                </Link>
                            </div>
                        )}
                        
                        <div className="text-sm text-gray-500">
                            Built with ❤️ for affiliate success
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}