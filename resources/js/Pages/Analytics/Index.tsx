import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import React, { useMemo, useState } from 'react';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell
} from 'recharts';
import { 
    TrendingUp, TrendingDown, PieChart as PieIcon, Activity, 
    Zap, Target, Info, Shield, Wallet, CreditCard, Clock, Trash2, CheckCircle2, History, Landmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DebtPaymentModal from '@/Components/DebtPaymentModal';

interface Props {
    stats: {
        income: number;
        expense: number;
        highestCategory: string;
        highestAmount: number;
        avgDailySpend: number;
        totalBalance: number;
        totalDebt: number;
        netWorth: number;
    };
    spendingByCategory: Array<{ name: string; value: number }>;
    cashflowTrend: Array<{ date: string; income: number; expense: number }>;
    debts: any[];
    wallets: any[];
}

const NAVY = '#1a2b4b';
const VERMILION = '#b24a31';
const COLORS = [NAVY, '#2c5282', '#b24a31', '#d44b2a', '#1e3a8a', '#991b1b'];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white border border-[#1a2b4b]/10 p-4 shadow-2xl backdrop-blur-md rounded-sm">
                <p className="text-[#1a2b4b]/40 text-[9px] font-black uppercase tracking-[0.2em] mb-3 border-b border-[#1a2b4b]/5 pb-2">{label}</p>
                {payload.map((entry: any, index: number) => (
                    <div key={index} className="flex items-center justify-between gap-8 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1a2b4b]/60">
                            {entry.name}
                        </span>
                        <span className="text-sm font-serif italic text-[#1a2b4b]">
                            Rp {new Intl.NumberFormat('id-ID').format(entry.value)}
                        </span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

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

export default function Index({ stats, spendingByCategory = [], cashflowTrend = [], debts = [], wallets = [] }: Props) {
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedDebt, setSelectedDebt] = useState<any>(null);

    const formatCurrency = (val: number) => 
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val).replace('IDR', 'Rp');

    const handleDeleteDebt = (id: number) => {
        if (confirm('Permanently purge this liability record?')) {
            router.delete(route('debts.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Financial Insights | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-12 space-y-24 pb-24 pt-8">
                {/* Insights Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative overflow-hidden bg-white border border-[#1a2b4b]/5 p-16 rounded-sm shadow-[0_40px_80px_-20px_rgba(26,43,75,0.04)]">
                    <div className="absolute right-0 top-0 w-1/3 h-full grayscale opacity-[0.05] pointer-events-none select-none">
                        <img src="/assets/images/kenzan-zen.png" className="w-full h-full object-cover" alt="" />
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3">Performance Analytics</h1>
                        <div className="flex items-center gap-6">
                            <h2 className="text-6xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">Financial Analytics</h2>
                            <div className="h-[1px] w-20 bg-[#1a2b4b]/10 hidden md:block" />
                        </div>
                    </div>

                    <div className="relative z-10 flex flex-col items-end">
                        <p className="text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/30 uppercase mb-1 italic">Total Net Worth</p>
                        <p className={`text-5xl font-serif italic tracking-tighter ${stats.netWorth >= 0 ? 'text-[#1a2b4b]' : 'text-[#b24a31]'}`}>
                            {formatCurrency(stats.netWorth)}
                        </p>
                    </div>
                </div>

                {/* Core Metrics Grid */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-12"
                >
                    {[
                        { label: 'Total Assets', val: formatCurrency(stats.totalBalance), icon: Wallet, desc: 'Available cash across all accounts', color: 'text-[#1a2b4b]', img: 'Kanzen-1.png' },
                        { label: 'Total Debts', val: formatCurrency(stats.totalDebt), icon: CreditCard, desc: 'Outstanding debt and obligations', color: 'text-[#b24a31]', img: 'Kanzen-2.png' },
                        { label: 'Monthly Balance', val: formatCurrency(stats.income - stats.expense), icon: Activity, desc: 'Net balance for current period', color: stats.income >= stats.expense ? 'text-[#1a2b4b]' : 'text-[#b24a31]', img: 'Kanzen-6.png' },
                    ].map((metric, i) => (
                        <motion.div 
                            key={i}
                            variants={itemVariants}
                            className="bg-white border border-[#1a2b4b]/5 p-10 shadow-[0_30px_60px_-15px_rgba(26,43,75,0.04)] rounded-sm group hover:border-[#1a2b4b]/10 transition-all relative overflow-hidden"
                        >
                            <div className="absolute right-0 bottom-0 w-24 h-24 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                                <img src={`/assets/images/${metric.img}`} className="w-full h-full object-cover grayscale" alt="" />
                            </div>

                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-[#f8f5f2] rounded-full group-hover:scale-110 transition-transform relative z-10">
                                    <metric.icon size={20} className={metric.color} />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a2b4b]/20 italic relative z-10">{metric.label}</span>
                            </div>
                            <p className={`text-4xl font-serif italic tracking-tighter mb-4 relative z-10 ${metric.color}`}>{metric.val}</p>
                            <p className="text-[10px] font-bold text-[#1a2b4b]/30 uppercase tracking-widest relative z-10">{metric.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Visual Analysis Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Cashflow Trends */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-10"
                    >
                        <div className="flex justify-between items-end border-b border-[#1a2b4b]/5 pb-6">
                            <div>
                                <h3 className="text-xl font-serif text-[#1a2b4b] italic mb-1 uppercase tracking-tight">Cashflow Pulse</h3>
                                <p className="text-[10px] font-bold text-[#1a2b4b]/30 uppercase tracking-[0.2em]">Daily income and expense tracking</p>
                            </div>
                            <div className="flex gap-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#1a2b4b]" />
                                    <span className="text-[9px] font-black text-[#1a2b4b]/40 uppercase tracking-widest">In</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#b24a31]" />
                                    <span className="text-[9px] font-black text-[#1a2b4b]/40 uppercase tracking-widest">Out</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="h-[400px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={cashflowTrend}>
                                    <defs>
                                        <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={NAVY} stopOpacity={0.05}/>
                                            <stop offset="95%" stopColor={NAVY} stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={VERMILION} stopOpacity={0.05}/>
                                            <stop offset="95%" stopColor={VERMILION} stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1a2b4b" strokeOpacity={0.03} vertical={false} />
                                    <XAxis 
                                        dataKey="date" 
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#1a2b4b', fontSize: 9, fontWeight: 900, opacity: 0.3 }}
                                    />
                                    <YAxis hide />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area 
                                        type="monotone" 
                                        dataKey="income" 
                                        name="Income"
                                        stroke={NAVY} 
                                        strokeWidth={1.5}
                                        fillOpacity={1} 
                                        fill="url(#colorIn)" 
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="expense" 
                                        name="Expense"
                                        stroke={VERMILION} 
                                        strokeWidth={1.5}
                                        fillOpacity={1} 
                                        fill="url(#colorOut)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Spending Allocation */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-10"
                    >
                        <div className="flex justify-between items-end border-b border-[#1a2b4b]/5 pb-6">
                            <div>
                                <h3 className="text-xl font-serif text-[#1a2b4b] italic mb-1 uppercase tracking-tight">Spending Vectors</h3>
                                <p className="text-[10px] font-bold text-[#1a2b4b]/30 uppercase tracking-[0.2em]">Distribution by category</p>
                            </div>
                            <span className="text-[9px] font-black text-[#1a2b4b]/40 uppercase tracking-widest">Monthly Allocation</span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={spendingByCategory}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={75}
                                            outerRadius={110}
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {spendingByCategory.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="space-y-6">
                                {spendingByCategory.slice(0, 5).map((entry, index) => (
                                    <div key={index} className="group">
                                        <div className="flex justify-between items-center mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1a2b4b]/60">{entry.name}</span>
                                            </div>
                                            <span className="text-xs font-serif italic text-[#1a2b4b]">{formatCurrency(entry.value)}</span>
                                        </div>
                                        <div className="h-[1px] bg-[#1a2b4b]/5 w-full overflow-hidden">
                                            <motion.div 
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ duration: 1, delay: 0.8 + (index * 0.1) }}
                                                className="h-full origin-left"
                                                style={{ backgroundColor: COLORS[index % COLORS.length], width: `${(entry.value / stats.expense) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Liability Management Section (Incorporating the Debts page content) */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="space-y-12"
                >
                    <div className="flex justify-between items-end border-b border-[#1a2b4b]/5 pb-6">
                        <div>
                            <h3 className="text-xl font-serif text-[#1a2b4b] italic mb-1 uppercase tracking-tight">Debt Management</h3>
                            <p className="text-[10px] font-bold text-[#1a2b4b]/30 uppercase tracking-[0.2em]">Detailed debt tracking and history</p>
                        </div>
                        <Landmark size={24} className="text-[#1a2b4b]/10" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {debts.map((debt, index) => {
                            const totalPaid = debt.payments?.reduce((sum: number, p: any) => sum + Number(p.amount), 0) || 0;
                            const remaining = debt.total_amount - totalPaid;
                            const progress = (totalPaid / debt.total_amount) * 100;

                            return (
                                <div key={debt.id} className="bg-white border border-[#1a2b4b]/5 p-8 flex flex-col shadow-sm rounded-sm">
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <h4 className="text-lg font-serif text-[#1a2b4b] mb-1">{debt.entity_name}</h4>
                                            <p className="text-[9px] font-bold tracking-[0.2em] text-[#1a2b4b]/30 uppercase italic">Due {new Date(debt.due_date).toLocaleDateString()}</p>
                                        </div>
                                        <button onClick={() => handleDeleteDebt(debt.id)} className="text-[#1a2b4b]/10 hover:text-[#b24a31] transition-colors">
                                            <Trash2 size={12} />
                                        </button>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]/20">
                                            <span>Outstanding</span>
                                            <span className="text-[#b24a31]">{formatCurrency(remaining)}</span>
                                        </div>
                                        <div className="h-[2px] bg-[#1a2b4b]/5 w-full overflow-hidden">
                                            <div className="h-full bg-[#1a2b4b]" style={{ width: `${progress}%` }} />
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-8 max-h-24 overflow-y-auto pr-2 custom-scrollbar">
                                        {debt.payments?.map((payment: any) => (
                                            <div key={payment.id} className="flex justify-between items-center text-[9px] font-bold border-b border-[#1a2b4b]/5 py-2">
                                                <span className="text-[#1a2b4b]/30">{new Date(payment.date).toLocaleDateString()}</span>
                                                <span className="text-[#1a2b4b]/60">{formatCurrency(payment.amount)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => {
                                            setSelectedDebt(debt);
                                            setIsPaymentModalOpen(true);
                                        }}
                                        disabled={remaining <= 0}
                                        className={`w-full py-4 text-[9px] font-black tracking-[0.3em] uppercase transition-all ${
                                            remaining <= 0 
                                            ? 'bg-green-50 text-green-600 border border-green-100' 
                                            : 'bg-[#1a2b4b] text-white hover:bg-[#1a2b4b]/95'
                                        }`}
                                    >
                                        {remaining <= 0 ? 'Settled' : 'Add Payment'}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Intelligence Footer */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="border border-[#1a2b4b]/5 p-12 bg-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
                        <Shield size={120} />
                    </div>
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-[#1a2b4b] text-white rounded-full">
                                    <Zap size={14} />
                                </div>
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a2b4b]">Financial Advisory</h4>
                            </div>
                            <p className="text-lg font-serif italic text-[#1a2b4b] leading-relaxed">
                                "Financial clarity is the bridge between ambition and stability. Your current liquidity ratio is healthy, but we recommend optimizing debt payments to accelerate net worth growth."
                            </p>
                        </div>
                        <div className="flex flex-col items-end gap-6">
                            <div className="flex gap-12 text-right">
                                <div>
                                    <p className="text-[9px] font-black text-[#1a2b4b]/20 uppercase mb-1">Spending Ratio</p>
                                    <p className="text-xl font-serif italic text-[#b24a31]">{Math.round((stats.expense / (stats.income || 1)) * 100)}%</p>
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-[#1a2b4b]/20 uppercase mb-1">Savings Rate</p>
                                    <p className="text-xl font-serif italic text-[#1a2b4b]">{Math.max(0, Math.round(((stats.income - stats.expense) / (stats.income || 1)) * 100))}%</p>
                                </div>
                            </div>
                            <button className="bg-[#1a2b4b] text-white px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#1a2b4b]/95 transition-all shadow-[0_20px_40px_-10px_rgba(26,43,75,0.2)]">
                                Download Statement
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            <DebtPaymentModal 
                isOpen={isPaymentModalOpen} 
                onClose={() => setIsPaymentModalOpen(false)} 
                debt={selectedDebt} 
                wallets={wallets} 
            />
        </AuthenticatedLayout>
    );
}
