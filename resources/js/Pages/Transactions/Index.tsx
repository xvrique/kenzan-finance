import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import React, { useState } from 'react';
import {
    Calendar as CalendarIcon,
    Wallet as WalletIcon,
    Tag,
    Trash2,
    Plus,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    TrendingUp,
    TrendingDown,
    Activity,
    ArrowUpRight,
    ArrowDownLeft,
    Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TransactionModal from '@/Components/TransactionModal';

interface Props {
    transactions: {
        data: any[];
        links: any[];
        total: number;
    };
    wallets: any[];
    categories: any[];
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
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

export default function Index({ transactions, wallets, categories }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount).replace('IDR', 'Rp');
    };

    const handleDelete = (id: number) => {
        if (confirm('Permanently delete this transaction entry?')) {
            router.delete(route('transactions.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Transactions | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12 pb-24 pt-4">
                {/* Transactions Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-8 border-b border-[#1a2b4b]/5">
                    <motion.div variants={itemVariants}>
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Financial Ledger</h1>
                        <div className="flex items-center gap-4">
                            <h2 className="text-4xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">Transactions</h2>
                            <div className="flex items-center gap-2 bg-[#1a2b4b]/5 px-4 py-2 rounded-full cursor-pointer hover:bg-[#1a2b4b]/10 transition-colors group">
                                <CalendarIcon size={12} className="text-[#1a2b4b]/40 group-hover:text-[#1a2b4b]" />
                                <span className="text-[9px] font-black tracking-widest uppercase text-[#1a2b4b]/60 group-hover:text-[#1a2b4b]">All Time</span>
                                <ChevronDown size={10} className="text-[#1a2b4b]/20" />
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex items-center gap-4">
                        <div className="flex p-1 bg-[#1a2b4b]/5 rounded-sm">
                            <button className="p-3 text-[#1a2b4b]/40 hover:text-[#1a2b4b] transition-all rounded-sm flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
                                <Search size={12} /> <span className="hidden xl:inline">Filter</span>
                            </button>
                        </div>
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#1a2b4b] text-white px-8 py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#1a2b4b]/95 transition-all flex items-center gap-3 shadow-[0_15px_30px_-10px_rgba(26,43,75,0.3)] rounded-sm active:scale-95"
                        >
                            <Plus size={14} strokeWidth={3} /> New Entry
                        </motion.button>
                    </div>
                </div>

                {/* Search & Statistics Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8 space-y-8">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-[#1a2b4b]/20 group-focus-within:text-[#1a2b4b] transition-colors">
                                <Search size={14} />
                            </div>
                            <input 
                                type="text" 
                                placeholder="Search by description, account, or category..."
                                className="w-full bg-white border border-[#1a2b4b]/5 px-14 py-4 text-[11px] font-bold tracking-widest uppercase placeholder:text-[#1a2b4b]/10 focus:ring-0 focus:border-[#1a2b4b]/20 transition-all shadow-sm rounded-sm"
                            />
                        </div>
                    </div>
                    <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                        <div className="bg-white border border-[#1a2b4b]/5 p-4 rounded-sm shadow-sm flex flex-col justify-center">
                            <p className="text-[8px] font-black tracking-[0.2em] text-[#1a2b4b]/20 uppercase mb-1">Total Entries</p>
                            <p className="text-xl font-bold font-sans text-[#1a2b4b]">{transactions.total}</p>
                        </div>
                        <div className="bg-[#1a2b4b] text-white p-4 rounded-sm shadow-xl flex items-center justify-center gap-3 cursor-pointer hover:bg-[#b24a31] transition-all">
                            <Filter size={12} />
                            <span className="text-[9px] font-black tracking-widest uppercase">Export</span>
                        </div>
                    </div>
                </div>

                {/* Financial Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { label: 'Largest Expense', val: '—', img: 'Kanzen-1.png', color: 'text-[#b24a31]' },
                        { label: 'Top Account', val: 'Digital Wallet', img: 'Kanzen-3.png', color: 'text-[#1a2b4b]' },
                        { label: 'Account Status', val: 'Stable', img: 'Kanzen-6.png', color: 'text-[#1a2b4b]' },
                    ].map((card, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white border border-[#1a2b4b]/5 p-8 rounded-sm shadow-sm relative overflow-hidden group hover:shadow-md transition-all"
                        >
                            <div className="absolute right-0 bottom-0 w-24 h-24 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-1000 grayscale pointer-events-none">
                                <img src={`/assets/images/${card.img}`} className="w-full h-full object-cover" alt="" />
                            </div>
                            <div className="relative z-10">
                                <p className="text-[8px] font-black tracking-[0.4em] text-[#1a2b4b]/30 uppercase mb-4">{card.label}</p>
                                <p className={`text-3xl font-serif italic tracking-tighter ${card.color}`}>{card.val}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-[#1a2b4b]/5 overflow-hidden shadow-[0_30px_70px_-20px_rgba(26,43,75,0.06)] rounded-sm relative"
                >
                    <div className="absolute inset-0 grayscale opacity-[0.01] pointer-events-none select-none">
                        <img src="/assets/images/Kanzen-4.png" className="w-full h-full object-cover" alt="" />
                    </div>

                    <div className="overflow-x-auto relative z-10">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#1a2b4b]/[0.02] text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/30 uppercase">
                                    <th className="px-8 py-5">Date / Description</th>
                                    <th className="px-8 py-5">Account</th>
                                    <th className="px-8 py-5">Category</th>
                                    <th className="px-8 py-5 text-right">Value</th>
                                    <th className="px-8 py-5 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1a2b4b]/5">
                                {transactions.data.map((tx) => (
                                    <tr key={tx.id} className="group hover:bg-[#f8f5f2]/40 transition-colors cursor-pointer border-b border-[#1a2b4b]/5 last:border-none">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${tx.category.type === 'expense' ? 'bg-[#b24a31]/10 text-[#b24a31]' : 'bg-[#1a2b4b]/10 text-[#1a2b4b]'}`}>
                                                    {tx.category.type === 'expense' ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[11px] font-bold text-[#1a2b4b] leading-none mb-1">{tx.description}</span>
                                                    <span className="text-[9px] font-bold text-[#1a2b4b]/30 tabular-nums uppercase">{new Date(tx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="text-[10px] font-bold text-[#1a2b4b] tracking-tight">{tx.wallet.name}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="text-[8px] font-black tracking-widest text-[#1a2b4b]/40 uppercase px-3 py-1 bg-[#1a2b4b]/5 rounded-sm">
                                                {tx.category.name}
                                            </span>
                                        </td>
                                        <td className={`px-8 py-5 text-right font-bold text-sm font-sans tabular-nums ${tx.category.type === 'expense' ? 'text-[#b24a31]' : 'text-[#1a2b4b]'}`}>
                                            {tx.category.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount).replace('Rp', '')}
                                        </td>
                                        <td className="px-8 py-5 text-center">
                                            <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleDelete(tx.id)}
                                                    className="p-2 text-[#1a2b4b]/20 hover:text-[#b24a31] hover:bg-[#b24a31]/5 transition-all rounded-sm"
                                                    title="Delete Entry"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {transactions.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-10 py-32 text-center">
                                            <div className="flex flex-col items-center gap-4 opacity-20 relative overflow-hidden p-20">
                                                <div className="absolute inset-0 grayscale opacity-10 pointer-events-none select-none">
                                                    <img src="/assets/images/Kanzen-4.png" className="w-full h-full object-cover" alt="" />
                                                </div>
                                                <Activity size={32} strokeWidth={1} className="text-[#1a2b4b] relative z-10" />
                                                <p className="text-[10px] font-black tracking-[0.5em] text-[#1a2b4b] uppercase relative z-10">No Transactions Yet</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {transactions.links.length > 3 && (
                        <div className="px-10 py-10 border-t border-[#1a2b4b]/5 flex flex-col sm:flex-row justify-between items-center gap-8 bg-[#f8f5f2]/10">
                            <p className="text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/20 uppercase">
                                Total Records: <span className="text-[#1a2b4b]/40">{transactions.data.length} / {transactions.total} Entries</span>
                            </p>
                            <div className="flex gap-1">
                                {transactions.links.map((link, i) => {
                                    if (link.url) {
                                        return (
                                            <Link
                                                key={i}
                                                href={link.url}
                                                className={`px-5 py-3 text-[9px] font-bold uppercase tracking-[0.2em] transition-all border rounded-sm ${link.active
                                                        ? 'bg-[#1a2b4b] text-white border-[#1a2b4b] shadow-xl'
                                                        : 'text-[#1a2b4b]/40 border-transparent hover:border-[#1a2b4b]/10 hover:text-[#1a2b4b]'
                                                    }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    }
                                    return null;
                                })}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>

            <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} wallets={wallets} categories={categories} />
        </AuthenticatedLayout>
    );
}
