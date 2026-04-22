import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import React, { useState } from 'react';
import { 
    Wallet, 
    Plus, 
    TrendingUp, 
    TrendingDown,
    ArrowRight,
    Zap,
    Activity,
    ArrowUpRight,
    ArrowDownLeft,
    Clock,
    History,
    Search,
    Bell,
    ChevronDown,
    Filter,
    Calendar,
    Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TransactionModal from '@/Components/TransactionModal';
import WalletModal from '@/Components/WalletModal';
import CategoryModal from '@/Components/CategoryModal';
import DebtModal from '@/Components/DebtModal';
import DebtPaymentModal from '@/Components/DebtPaymentModal';

interface Props {
    wallets: any[];
    categories: any[];
    recentTransactions: any[];
    totalBalance: number;
    totalNetWorth: number;
    monthlyIncome: number;
    monthlyExpense: number;
    debts: any[];
    debtAmount: number;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function Dashboard({ 
    wallets = [], 
    categories = [], 
    recentTransactions = [], 
    totalBalance = 0, 
    totalNetWorth = 0,
    monthlyIncome = 0, 
    monthlyExpense = 0,
    debts = [],
    debtAmount = 0
}: Props) {
    const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    const [isDebtModalOpen, setIsDebtModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedDebt, setSelectedDebt] = useState<any>(null);
    
    const { data, setData, post, processing, reset } = useForm({
        query: '',
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount).replace('IDR', 'Rp');
    };

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard | Kenzan Finance" />

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12 pb-24 pt-4"
            >
                {/* Redesigned Dashboard Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-8 border-b border-[#1a2b4b]/5">
                    <motion.div variants={itemVariants}>
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Portfolio Dashboard</h1>
                        <div className="flex items-center gap-4">
                            <h2 className="text-4xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">Overview</h2>
                            <div className="flex items-center gap-2 bg-[#1a2b4b]/5 px-4 py-2 rounded-full cursor-pointer hover:bg-[#1a2b4b]/10 transition-colors group">
                                <Calendar size={12} className="text-[#1a2b4b]/40 group-hover:text-[#1a2b4b]" />
                                <span className="text-[9px] font-black tracking-widest uppercase text-[#1a2b4b]/60 group-hover:text-[#1a2b4b]">Last 30 Days</span>
                                <ChevronDown size={10} className="text-[#1a2b4b]/20" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
                        <div className="flex p-1 bg-[#1a2b4b]/5 rounded-sm mr-4">
                            {[
                                { name: 'Wallet', icon: <Wallet size={12} />, onClick: () => setIsWalletModalOpen(true) },
                                { name: 'Category', icon: <Plus size={12} />, onClick: () => setIsCategoryModalOpen(true) },
                                { name: 'Debt', icon: <Zap size={12} />, onClick: () => setIsDebtModalOpen(true) },
                            ].map((btn) => (
                                <button 
                                    key={btn.name}
                                    onClick={btn.onClick}
                                    title={`Add ${btn.name}`}
                                    className="p-3 text-[#1a2b4b]/40 hover:text-[#1a2b4b] hover:bg-white hover:shadow-sm transition-all rounded-sm flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest"
                                >
                                    {btn.icon} <span className="hidden xl:inline">{btn.name}</span>
                                </button>
                            ))}
                        </div>
                        <button 
                            onClick={() => setIsTransactionModalOpen(true)}
                            className="bg-[#1a2b4b] text-white px-8 py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#1a2b4b]/95 transition-all flex items-center gap-3 shadow-[0_15px_30px_-10px_rgba(26,43,75,0.3)] rounded-sm active:scale-95"
                        >
                            <Plus size={14} strokeWidth={3} /> New Transaction
                        </button>
                    </motion.div>
                </div>

                {/* KPI Matrix: Strategic Metrics Row */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {[
                        { label: 'Net Worth', val: formatCurrency(totalNetWorth), color: totalNetWorth >= 0 ? 'text-[#1a2b4b]' : 'text-[#b24a31]', icon: Target, trend: '+4.2%', isPositive: true },
                        { label: 'Cash Balance', val: formatCurrency(totalBalance), color: 'text-[#1a2b4b]', icon: Wallet, trend: '+12.5%', isPositive: true },
                        { label: 'Total Debts', val: formatCurrency(debtAmount), color: 'text-[#b24a31]', icon: TrendingDown, trend: '-2.1%', isPositive: true },
                        { label: 'Mo. Inflow', val: formatCurrency(monthlyIncome), color: 'text-[#1a2b4b]', icon: ArrowUpRight, trend: 'High', isPositive: true },
                        { label: 'Mo. Outflow', val: formatCurrency(monthlyExpense), color: 'text-[#b24a31]', icon: ArrowDownLeft, trend: 'Normal', isPositive: true },
                        { label: 'Due Soon', val: formatCurrency(debts.length > 0 ? debts[0].total_amount : 0), color: 'text-[#b24a31]', icon: Clock, trend: '3 Days', isPositive: false },
                    ].map((kpi, i) => (
                        <motion.div 
                            key={i}
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            className="bg-white border border-[#1a2b4b]/5 p-6 shadow-[0_10px_30px_-15px_rgba(26,43,75,0.05)] hover:shadow-[0_20px_50px_-20px_rgba(26,43,75,0.12)] transition-all duration-500 rounded-sm relative overflow-hidden group flex flex-col justify-between h-44"
                        >
                            {/* Signature Accent Line */}
                            <div className="absolute top-0 left-0 w-[2px] h-0 bg-[#1a2b4b] group-hover:h-full transition-all duration-700 ease-in-out" />
                            
                            <div className="flex justify-between items-start relative z-10">
                                <div className="w-10 h-10 bg-[#f8f5f2] rounded-sm flex items-center justify-center text-[#1a2b4b]/60 group-hover:bg-[#1a2b4b] group-hover:text-white transition-all duration-300 ease-out">
                                    <kpi.icon size={16} strokeWidth={1.5} />
                                </div>
                                <div className={`px-2 py-1 rounded-sm text-[8px] font-black tracking-widest uppercase flex items-center gap-1 ${kpi.isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                    <span className="w-1 h-1 rounded-full bg-current opacity-40 animate-pulse" />
                                    {kpi.trend}
                                </div>
                            </div>
                            
                            <div className="relative z-10">
                                <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3 group-hover:text-[#1a2b4b]/40 transition-colors duration-300">
                                    {kpi.label}
                                </p>
                                <p className={`text-2xl font-serif italic tracking-tighter leading-none ${kpi.color}`}>
                                    {kpi.val}
                                </p>
                            </div>

                            {/* Background Pattern Hint */}
                            <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-[#1a2b4b] rotate-12 group-hover:rotate-0 group-hover:opacity-[0.05] transition-all duration-700 pointer-events-none">
                                <kpi.icon size={80} strokeWidth={1} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Primary Activity Column */}
                    <motion.div 
                        variants={itemVariants}
                        className="lg:col-span-8 space-y-8"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <History size={16} className="text-[#1a2b4b]/40" />
                                <h3 className="text-[12px] font-black tracking-[0.3em] uppercase text-[#1a2b4b]">Recent Activity</h3>
                            </div>
                            <Link 
                                href={route('transactions.index')} 
                                className="text-[9px] font-bold tracking-[0.3em] text-[#1a2b4b]/40 hover:text-[#b24a31] transition-all uppercase flex items-center gap-2 group"
                            >
                                View All <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="bg-white border border-[#1a2b4b]/5 shadow-sm rounded-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-[#1a2b4b]/[0.02] text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/30 uppercase">
                                            <th className="px-8 py-5">Account / Description</th>
                                            <th className="px-8 py-5">Category</th>
                                            <th className="px-8 py-5">Date</th>
                                            <th className="px-8 py-5 text-right">Value</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#1a2b4b]/5">
                                        {recentTransactions.map((tx) => (
                                            <tr key={tx.id} className="group hover:bg-[#f8f5f2]/40 transition-colors cursor-pointer">
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${tx.type === 'expense' ? 'bg-[#b24a31]/10 text-[#b24a31]' : 'bg-[#1a2b4b]/10 text-[#1a2b4b]'}`}>
                                                            {tx.wallet?.name?.charAt(0) || 'W'}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-[11px] font-bold text-[#1a2b4b] leading-none mb-1">{tx.description}</span>
                                                            <span className="text-[9px] font-bold text-[#1a2b4b]/30 uppercase tracking-widest">{tx.wallet?.name}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5">
                                                    <span className="text-[8px] font-black tracking-widest text-[#1a2b4b]/40 uppercase px-3 py-1 bg-[#1a2b4b]/5 rounded-sm">
                                                        {tx.category?.name || 'Uncategorized'}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-5 text-[10px] font-bold text-[#1a2b4b]/40 tabular-nums">
                                                    {new Date(tx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })}
                                                </td>
                                                <td className={`px-8 py-5 text-right font-bold text-sm font-sans tabular-nums ${tx.type === 'expense' ? 'text-[#b24a31]' : 'text-[#1a2b4b]'}`}>
                                                    {tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount).replace('Rp', '')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>

                    {/* Secondary Insights Column */}
                    <div className="lg:col-span-4 space-y-10">
                        {/* Debt Management Section */}
                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Zap size={14} className="text-[#b24a31]" />
                                    <h3 className="text-[11px] font-black tracking-[0.3em] uppercase text-[#1a2b4b]">Managed Debts</h3>
                                </div>
                                <Link href={route('analytics.index')} className="text-[9px] font-black text-[#b24a31] hover:underline tracking-widest uppercase">Manage</Link>
                            </div>

                            <div className="space-y-4">
                                {debts.slice(0, 2).map((debt) => {
                                    const totalPaid = debt.payments_sum_amount || 0;
                                    const progress = (totalPaid / debt.total_amount) * 100;
                                    return (
                                        <div key={debt.id} className="bg-white border border-[#1a2b4b]/5 p-6 rounded-sm shadow-sm hover:border-[#b24a31]/20 transition-all group">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h4 className="text-[11px] font-bold text-[#1a2b4b] uppercase tracking-wider mb-1">{debt.entity_name}</h4>
                                                    <p className="text-[9px] font-bold text-[#1a2b4b]/30 uppercase italic">Next: {new Date(debt.due_date).toLocaleDateString()}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[9px] font-black text-[#b24a31] uppercase tracking-tighter">{Math.round(progress)}% PAID</p>
                                                </div>
                                            </div>

                                            <div className="h-[2px] bg-[#1a2b4b]/5 w-full mb-6 overflow-hidden rounded-full">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progress}%` }}
                                                    className="h-full bg-[#b24a31]" 
                                                />
                                            </div>

                                            <div className="flex justify-between items-end mb-6">
                                                <div>
                                                    <p className="text-[8px] font-black text-[#1a2b4b]/20 uppercase tracking-widest mb-1">Balance</p>
                                                    <p className="text-lg font-bold font-sans text-[#b24a31]">{formatCurrency(debt.total_amount - totalPaid)}</p>
                                                </div>
                                                <button 
                                                    onClick={() => { setSelectedDebt(debt); setIsPaymentModalOpen(true); }}
                                                    className="text-[9px] font-black bg-[#1a2b4b] text-white px-4 py-2 uppercase tracking-widest hover:bg-[#b24a31] transition-colors"
                                                >
                                                    Pay Now
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Smart Advisory Card */}
                        <motion.div 
                            variants={itemVariants}
                            className="bg-[#1a2b4b] text-white p-8 rounded-sm relative overflow-hidden group shadow-2xl"
                        >
                            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                                <TrendingUp size={160} />
                            </div>
                            <div className="relative z-10 space-y-6">
                                <div className="flex items-center gap-3">
                                    <Zap size={14} className="text-[#b24a31]" />
                                    <span className="text-[9px] font-black tracking-[0.4em] uppercase">Smart Insight</span>
                                </div>
                                <p className="text-sm font-serif italic leading-relaxed opacity-80">
                                    "Your current savings rate is 15% higher than last month. Consider moving Rp 2.500.000 to your high-yield account."
                                </p>
                                <button className="text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-[#b24a31] transition-colors">
                                    Analyze Details <ArrowRight size={10} />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            <TransactionModal isOpen={isTransactionModalOpen} onClose={() => setIsTransactionModalOpen(false)} wallets={wallets} categories={categories} />
            <WalletModal isOpen={isWalletModalOpen} onClose={() => setIsWalletModalOpen(false)} />
            <CategoryModal isOpen={isCategoryModalOpen} onClose={() => setIsCategoryModalOpen(false)} />
            <DebtModal isOpen={isDebtModalOpen} onClose={() => setIsDebtModalOpen(false)} />
            <DebtPaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} debt={selectedDebt} wallets={wallets} />
        </AuthenticatedLayout>
    );
}
