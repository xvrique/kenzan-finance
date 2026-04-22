import React from 'react';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface DashboardProps {
    wallets: any[];
    debts: any[];
    recentTransactions: any[];
}

export default function Dashboard({ wallets, debts, recentTransactions }: DashboardProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 p-8 text-zinc-200">
            <Head title="Dashboard | Kenzan Finance" />
            
            <motion.div 
                className="max-w-7xl mx-auto space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.header variants={itemVariants} className="flex justify-between items-center">
                    <h1 className="text-4xl font-bold tracking-tight text-white">Overview</h1>
                    <div className="flex gap-4">
                        <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md hover:border-zinc-700 transition-colors text-white">
                            + Transaction
                        </button>
                    </div>
                </motion.header>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {/* Total Balance - Bento Large */}
                    <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2">
                        <Card className="h-full bg-zinc-900/50 border-zinc-800 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle className="text-zinc-400 font-medium">Net Worth</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-5xl font-bold text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                                    $24,500.00
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Quick Stats - Bento Small */}
                    <motion.div variants={itemVariants}>
                        <Card className="h-full bg-zinc-900/50 border-zinc-800">
                            <CardHeader>
                                <CardTitle className="text-zinc-400 font-medium">Monthly Income</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-semibold text-cyan-400">+$5,200.00</div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <Card className="h-full bg-zinc-900/50 border-zinc-800">
                            <CardHeader>
                                <CardTitle className="text-zinc-400 font-medium">Monthly Expenses</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-semibold text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                                    -$3,100.00
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Active Debts - Bento Wide */}
                    <motion.div variants={itemVariants} className="md:col-span-3 lg:col-span-3">
                        <Card className="h-full bg-zinc-900/50 border-zinc-800">
                            <CardHeader>
                                <CardTitle className="text-zinc-200">Active Debts</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-300">Student Loan (Payable)</span>
                                        <span className="text-red-400">$15,000 / $25,000</span>
                                    </div>
                                    <Progress value={60} className="h-2 bg-zinc-800 [&>div]:bg-red-500" />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-300">Car Loan (Payable)</span>
                                        <span className="text-red-400">$4,000 / $10,000</span>
                                    </div>
                                    <Progress value={40} className="h-2 bg-zinc-800 [&>div]:bg-red-500" />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Recent Wallets - Bento Tall */}
                    <motion.div variants={itemVariants} className="md:col-span-1 lg:col-span-1">
                        <Card className="h-full bg-zinc-900/50 border-zinc-800">
                            <CardHeader>
                                <CardTitle className="text-zinc-200">Wallets</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                                    <span className="text-zinc-300">Main Bank</span>
                                    <span className="text-emerald-400">$12,000</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                                    <span className="text-zinc-300">Crypto</span>
                                    <span className="text-cyan-400">$8,500</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                                    <span className="text-zinc-300">Cash</span>
                                    <span className="text-emerald-400">$4,000</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
