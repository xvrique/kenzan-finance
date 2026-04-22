import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import React, { useState } from 'react';
import {
    Zap,
    Trash2,
    Plus,
    Clock,
    History,
    Activity,
    ArrowUpRight,
    ArrowDownLeft,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DebtModal from '@/Components/DebtModal';
import DebtPaymentModal from '@/Components/DebtPaymentModal';

interface Props {
    debts: any[];
    wallets: any[];
}

export default function Index({ debts = [], wallets = [] }: Props) {
    const [isDebtModalOpen, setIsDebtModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedDebt, setSelectedDebt] = useState<any>(null);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount).replace('IDR', 'Rp');
    };

    const handleDelete = (id: number) => {
        if (confirm('Permanently purge this liability record?')) {
            router.delete(route('debts.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Managed Liabilities | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-12 space-y-16 pb-20 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3">Liability Management</h1>
                        <h2 className="text-5xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter">Managed Debts</h2>
                    </motion.div>
                    
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsDebtModalOpen(true)}
                        className="bg-[#1a2b4b] text-white px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#1a2b4b]/95 transition-all flex items-center gap-4 shadow-[0_20px_40px_-10px_rgba(26,43,75,0.2)]"
                    >
                        <Plus size={16} /> New Liability
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {debts.map((debt, index) => {
                        const totalPaid = debt.debt_payments?.reduce((sum: number, p: any) => sum + Number(p.amount), 0) || 0;
                        const remaining = debt.total_amount - totalPaid;
                        const progress = (totalPaid / debt.total_amount) * 100;

                        return (
                            <motion.div
                                key={debt.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-white border border-[#1a2b4b]/5 p-10 flex flex-col shadow-[0_30px_60px_-15px_rgba(26,43,75,0.04)] hover:shadow-[0_40px_80px_-20px_rgba(26,43,75,0.1)] transition-all rounded-sm relative overflow-hidden"
                            >
                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div>
                                        <h3 className="text-xl font-serif text-[#1a2b4b] mb-1">{debt.entity_name}</h3>
                                        <div className="flex items-center gap-2">
                                            <Clock size={10} className="text-[#1a2b4b]/20" />
                                            <p className="text-[9px] font-bold tracking-[0.2em] text-[#1a2b4b]/30 uppercase italic">Due {new Date(debt.due_date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(debt.id)}
                                        className="p-2 text-[#1a2b4b]/10 hover:text-[#b24a31] transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>

                                <div className="space-y-6 mb-10 relative z-10">
                                    <div className="flex justify-between items-end border-b border-[#1a2b4b]/5 pb-4">
                                        <span className="text-[9px] font-black text-[#1a2b4b]/20 uppercase tracking-[0.3em]">Principal</span>
                                        <span className="text-sm font-serif text-[#1a2b4b]/40 italic">{formatCurrency(debt.total_amount)}</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-[9px] font-black text-[#b24a31]/60 uppercase tracking-[0.3em]">Outstanding</span>
                                        <span className="text-3xl font-serif text-[#b24a31] tracking-tighter leading-none">{formatCurrency(remaining)}</span>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="mb-10 h-1 bg-[#1a2b4b]/5 rounded-full overflow-hidden relative z-10">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-[#1a2b4b]" 
                                    />
                                </div>

                                <div className="space-y-4 mb-10 relative z-10">
                                    <div className="flex items-center gap-3 mb-4 opacity-30">
                                        <History size={12} />
                                        <span className="text-[9px] font-black tracking-[0.3em] uppercase">Repayment Stream</span>
                                    </div>
                                    <div className="space-y-3 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                                        {debt.debt_payments && debt.debt_payments.length > 0 ? debt.debt_payments.map((payment: any) => (
                                            <div key={payment.id} className="flex justify-between items-center text-[10px] font-bold py-2 border-b border-[#1a2b4b]/5">
                                                <span className="text-[#1a2b4b]/30">{new Date(payment.date).toLocaleDateString()}</span>
                                                <span className="text-[#1a2b4b]/60">{formatCurrency(payment.amount)}</span>
                                            </div>
                                        )) : (
                                            <p className="text-[9px] font-bold tracking-widest text-[#1a2b4b]/20 uppercase italic">No payments recorded</p>
                                        )}
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        setSelectedDebt(debt);
                                        setIsPaymentModalOpen(true);
                                    }}
                                    disabled={remaining <= 0}
                                    className={`w-full py-5 text-[10px] font-bold tracking-[0.4em] uppercase transition-all shadow-xl flex items-center justify-center gap-3 ${
                                        remaining <= 0 
                                        ? 'bg-green-50 text-green-600 cursor-default border border-green-100' 
                                        : 'bg-[#1a2b4b] text-white hover:bg-[#1a2b4b]/95'
                                    }`}
                                >
                                    {remaining <= 0 ? (
                                        <>
                                            <CheckCircle2 size={14} /> Settlement Complete
                                        </>
                                    ) : (
                                        'Add Repayment >'
                                    )}
                                </button>
                            </motion.div>
                        );
                    })}

                    {debts.length === 0 && (
                        <div className="col-span-full py-32 flex flex-col items-center gap-6 opacity-20 border border-dashed border-[#1a2b4b]/10">
                            <Zap size={48} strokeWidth={1} className="text-[#1a2b4b]" />
                            <p className="text-[11px] font-black tracking-[0.5em] text-[#1a2b4b] uppercase">No Active Liabilities</p>
                        </div>
                    )}
                </div>
            </div>

            <DebtModal isOpen={isDebtModalOpen} onClose={() => setIsDebtModalOpen(false)} />
            <DebtPaymentModal 
                isOpen={isPaymentModalOpen} 
                onClose={() => setIsPaymentModalOpen(false)} 
                debt={selectedDebt} 
                wallets={wallets} 
            />
        </AuthenticatedLayout>
    );
}
