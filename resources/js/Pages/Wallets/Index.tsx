import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Wallet as WalletIcon, Plus, CreditCard, Banknote, Landmark, Trash2, Pencil, Activity, Hash, ArrowRight, Coins } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WalletModal from '@/Components/WalletModal';

interface Wallet {
    id: number;
    name: string;
    type: 'bank' | 'cash' | 'crypto' | 'e-wallet';
    balance: string | number;
}

interface Props {
    wallets: Wallet[];
}

export default function Index({ wallets }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingWallet, setEditingWallet] = useState<Wallet | null>(null);
    
    const { delete: destroy } = useForm();

    const formatCurrency = (amount: string | number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(Number(amount)).replace('IDR', 'Rp');
    };

    const getIcon = (type: string) => {
        const props = { size: 18, className: "text-[#1a2b4b]" };
        switch (type) {
            case 'bank': return <Landmark {...props} />;
            case 'cash': return <Banknote {...props} />;
            case 'crypto': return <Coins {...props} />;
            case 'e-wallet': return <CreditCard {...props} />;
            default: return <WalletIcon {...props} />;
        }
    };

    const handleEdit = (wallet: Wallet) => {
        setEditingWallet(wallet);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this account? All associated records will be preserved.')) {
            destroy(route('wallets.destroy', id));
        }
    };

    const openCreateModal = () => {
        setEditingWallet(null);
        setIsModalOpen(true);
    };

    const WalletCard = React.forwardRef<HTMLDivElement, { wallet: Wallet, index: number }>(({ wallet, index }, ref) => (
        <motion.div 
            ref={ref}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white border border-[#1a2b4b]/5 p-12 shadow-[0_30px_70px_-20px_rgba(26,43,75,0.06)] hover:shadow-[0_40px_80px_-15px_rgba(26,43,75,0.12)] transition-all overflow-hidden rounded-sm"
        >
            {/* Artisanal Overlay */}
            <div className="absolute right-0 bottom-0 w-32 h-32 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-1000 pointer-events-none grayscale">
                <img src={`/assets/images/Kanzen-${(index % 6) + 1}.png`} className="w-full h-full object-cover" alt="" />
            </div>

            <div className="relative z-10 space-y-12">
                <div className="flex justify-between items-start">
                    <div className="p-4 bg-[#f8f5f2] border border-[#1a2b4b]/10 group-hover:border-[#1a2b4b]/30 transition-colors">
                        {getIcon(wallet.type)}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                        <button 
                            onClick={() => handleEdit(wallet)}
                            className="p-2.5 text-[#1a2b4b]/20 hover:text-[#1a2b4b] hover:bg-[#f8f5f2] transition-all rounded-sm"
                        >
                            <Pencil size={12} />
                        </button>
                        <button 
                            onClick={() => handleDelete(wallet.id)}
                            className="p-2.5 text-[#1a2b4b]/20 hover:text-[#b24a31] hover:bg-[#b24a31]/5 transition-all rounded-sm"
                        >
                            <Trash2 size={12} />
                        </button>
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <p className="text-[10px] font-black tracking-[0.3em] text-[#1a2b4b]/30 uppercase italic">{wallet.type}</p>
                        <div className="h-[1px] w-4 bg-[#1a2b4b]/10" />
                    </div>
                    <h3 className="text-xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">{wallet.name}</h3>
                </div>

                <div className="space-y-1">
                    <p className="text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/20 uppercase">Current Balance</p>
                    <p className="text-5xl font-serif tracking-tighter text-[#1a2b4b] transition-all group-hover:translate-x-1">
                        {formatCurrency(wallet.balance)}
                    </p>
                </div>
            </div>
        </motion.div>
    ));

    const totalBalance = wallets.reduce((sum, w) => sum + Number(w.balance), 0);

    return (
        <AuthenticatedLayout>
            <Head title="Managed Accounts | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-12 space-y-16 pb-20 pt-8">
                {/* Immersive Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative overflow-hidden bg-white border border-[#1a2b4b]/5 p-16 rounded-sm shadow-[0_40px_80px_-20px_rgba(26,43,75,0.04)]">
                    <div className="absolute right-0 top-0 w-1/3 h-full grayscale opacity-[0.05] pointer-events-none select-none">
                        <img src="/assets/images/kenzan-macro.png" className="w-full h-full object-cover" alt="" />
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3">Accounts Overview</h1>
                        <div className="flex items-center gap-6">
                            <h2 className="text-6xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">My Wallets</h2>
                            <div className="h-[1px] w-20 bg-[#1a2b4b]/10 hidden md:block" />
                        </div>
                    </div>

                    <div className="relative z-10">
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={openCreateModal}
                            className="bg-[#1a2b4b] text-white px-10 py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#1a2b4b]/95 transition-all flex items-center gap-4 shadow-[0_20px_40px_-10px_rgba(26,43,75,0.2)]"
                        >
                            <Plus size={16} /> New Account
                        </motion.button>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row items-center gap-10 bg-white/50 border border-[#1a2b4b]/5 p-8 rounded-sm backdrop-blur-sm"
                >
                    <div className="flex items-center gap-6">
                        <div className="p-4 bg-white border border-[#1a2b4b]/5">
                            <Landmark size={24} className="text-[#1a2b4b]/30" />
                        </div>
                        <div>
                            <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/40 uppercase mb-1">Total Balance</p>
                            <p className="text-3xl font-serif text-[#1a2b4b] italic tracking-tighter">{formatCurrency(totalBalance)}</p>
                        </div>
                    </div>
                    <div className="h-12 w-[1px] bg-[#1a2b4b]/10 hidden md:block" />
                    <div className="flex items-center gap-6">
                        <div className="p-4 bg-white border border-[#1a2b4b]/5">
                            <Activity size={24} className="text-[#1a2b4b]/30" />
                        </div>
                        <div>
                            <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/40 uppercase mb-1">Number of Accounts</p>
                            <p className="text-3xl font-serif text-[#1a2b4b] italic tracking-tighter">{wallets.length}</p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                    <AnimatePresence mode="popLayout">
                        {wallets.map((wallet, index) => (
                            <WalletCard key={wallet.id} wallet={wallet} index={index} />
                        ))}
                    </AnimatePresence>

                    {wallets.length === 0 && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-full py-32 text-center border border-dashed border-[#1a2b4b]/10 bg-white/50 backdrop-blur-sm"
                        >
                            <WalletIcon className="mx-auto text-[#1a2b4b]/10 mb-8" size={64} strokeWidth={0.5} />
                            <p className="text-[#1a2b4b]/30 text-[10px] font-bold uppercase tracking-[0.5em] italic">No Accounts Found</p>
                        </motion.div>
                    )}
                </div>
            </div>

            <WalletModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                wallet={editingWallet}
            />
        </AuthenticatedLayout>
    );
}
