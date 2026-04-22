import { Fragment, useMemo } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, CreditCard, Calendar as CalendarIcon, Tag, Plus, Minus, Activity, AlertCircle } from 'lucide-react';
import { useForm } from '@inertiajs/react';
import CurrencyInput from './CurrencyInput';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    wallets: any[];
    categories: any[];
}

export default function TransactionModal({ isOpen, onClose, wallets, categories }: Props) {
    const { data, setData, post, processing, reset, errors } = useForm({
        amount: '',
        wallet_id: '',
        category_id: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense',
        note: ''
    });

    const filteredCategories = categories.filter(c => c.type === data.type);

    const selectedWallet = useMemo(() => 
        wallets.find(w => w.id.toString() === data.wallet_id),
    [data.wallet_id, wallets]);

    const isInsufficientBalance = useMemo(() => {
        if (!selectedWallet || data.type !== 'expense') return false;
        return Number(data.amount) > selectedWallet.balance;
    }, [selectedWallet, data.amount, data.type]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount).replace('IDR', 'Rp');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isInsufficientBalance) return;

        post(route('transactions.store'), {
            onSuccess: () => {
                onClose();
                reset();
            },
        });
    };

    const navy = "#1a2b4b";
    const vermilion = "#b84d3d";

    return (
        <Transition show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[60]" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-[#1a2b4b]/60 backdrop-blur-md" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95 translate-y-8"
                            enterTo="opacity-100 scale-100 translate-y-0"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100 translate-y-0"
                            leaveTo="opacity-0 scale-95 translate-y-8"
                        >
                            <Dialog.Panel className="w-full max-w-xl transform overflow-hidden bg-white p-12 shadow-2xl transition-all relative border border-[#1a2b4b]/5 rounded-[3rem]">
                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div>
                                        <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Transaction Entry</p>
                                        <Dialog.Title className="text-3xl font-serif text-[#1a2b4b] uppercase italic">
                                            Log Transaction
                                        </Dialog.Title>
                                    </div>
                                    <button onClick={onClose} className="p-2 text-[#1a2b4b]/20 hover:text-[#b24a31] transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                                    {/* Type Toggle */}
                                    <div className="flex p-1 bg-[#f8f5f2] border border-[#1a2b4b]/5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setData('type', 'income');
                                                setData('category_id', '');
                                            }}
                                            className={`flex-1 flex items-center justify-center gap-3 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${data.type === 'income' ? 'bg-[#1a2b4b] text-white shadow-lg' : 'text-[#1a2b4b]/40 hover:text-[#1a2b4b]'}`}
                                        >
                                            <Plus size={14} /> Inflow
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setData('type', 'expense');
                                                setData('category_id', '');
                                            }}
                                            className={`flex-1 flex items-center justify-center gap-3 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${data.type === 'expense' ? 'bg-[#b24a31] text-white shadow-lg' : 'text-[#1a2b4b]/40 hover:text-[#1a2b4b]'}`}
                                        >
                                            <Minus size={14} /> Outflow
                                        </button>
                                    </div>

                                    {/* Amount Input */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a2b4b]/40">Amount</label>
                                        <div className="bg-white border-0 border-b border-[#1a2b4b]/10">
                                            <CurrencyInput
                                                label=""
                                                value={data.amount}
                                                onChange={val => setData('amount', val)}
                                                error={errors.amount}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Wallet Select */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-end mb-1">
                                                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a2b4b]/40">Wallet</label>
                                                {selectedWallet && (
                                                    <span className={`text-[9px] font-bold uppercase tracking-wider ${isInsufficientBalance ? 'text-[#b24a31]' : 'text-[#1a2b4b]/40'}`}>
                                                        Bal: {formatCurrency(selectedWallet.balance)}
                                                    </span>
                                                )}
                                            </div>
                                            <div className={`relative border-b pb-1 transition-colors ${isInsufficientBalance ? 'border-[#b24a31]' : 'border-[#1a2b4b]/10'}`}>
                                                <select 
                                                    value={data.wallet_id}
                                                    onChange={e => setData('wallet_id', e.target.value)}
                                                    className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 appearance-none"
                                                >
                                                    <option value="">Select Wallet</option>
                                                    {wallets.map(w => (
                                                        <option key={w.id} value={w.id}>{w.name}</option>
                                                    ))}
                                                </select>
                                                <CreditCard className={`absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none ${isInsufficientBalance ? 'text-[#b24a31]' : 'text-[#1a2b4b]/10'}`} size={14} />
                                            </div>
                                            {isInsufficientBalance && (
                                                <div className="flex items-center gap-2 mt-2 text-[#b24a31]">
                                                    <AlertCircle size={12} />
                                                    <p className="text-[9px] font-black uppercase tracking-widest leading-none">Insufficient balance</p>
                                                </div>
                                            )}
                                            {errors.wallet_id && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.wallet_id}</p>}
                                        </div>

                                        {/* Category Select */}
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a2b4b]/40">Category</label>
                                            <div className="relative border-b border-[#1a2b4b]/10 pb-1">
                                                <select 
                                                    value={data.category_id}
                                                    onChange={e => setData('category_id', e.target.value)}
                                                    className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 appearance-none"
                                                >
                                                    <option value="">Select Category</option>
                                                    {filteredCategories.map(c => (
                                                        <option key={c.id} value={c.id}>{c.name}</option>
                                                    ))}
                                                </select>
                                                <Tag className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1a2b4b]/10 pointer-events-none" size={14} />
                                            </div>
                                            {errors.category_id && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.category_id}</p>}
                                        </div>
                                    </div>

                                    {/* Date Input */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a2b4b]/40">Date</label>
                                        <div className="relative border-b border-[#1a2b4b]/10 pb-1">
                                            <input
                                                type="date"
                                                value={data.date}
                                                onChange={e => setData('date', e.target.value)}
                                                className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0"
                                            />
                                            <CalendarIcon className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1a2b4b]/10 pointer-events-none" size={14} />
                                        </div>
                                        {errors.date && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.date}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing || isInsufficientBalance}
                                        className={`w-full text-white text-[11px] font-bold tracking-[0.4em] uppercase py-6 transition-all shadow-2xl mt-4 ${isInsufficientBalance ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1a2b4b] hover:bg-[#1a2b4b]/95'}`}
                                    >
                                        {processing ? 'Processing...' : isInsufficientBalance ? 'Insufficient Funds' : 'Save Transaction'}
                                    </button>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
