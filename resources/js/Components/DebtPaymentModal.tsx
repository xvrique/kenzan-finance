import { Fragment, useEffect, useMemo } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X, CreditCard, Wallet as WalletIcon, Calendar as CalendarIcon, Activity, AlertCircle } from 'lucide-react';
import CurrencyInput from './CurrencyInput';

interface Wallet {
    id: number;
    name: string;
    balance: number;
}

interface Debt {
    id: number;
    entity_name: string;
    total_amount: string | number;
    type: 'payable' | 'receivable';
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    debt: Debt | null;
    wallets: Wallet[];
}

export default function DebtPaymentModal({ isOpen, onClose, debt, wallets }: Props) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        debt_id: '',
        wallet_id: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        if (isOpen && debt) {
            setData('debt_id', debt.id.toString());
            clearErrors();
        }
    }, [isOpen, debt]);

    const selectedWallet = useMemo(() => 
        wallets.find(w => w.id.toString() === data.wallet_id),
    [data.wallet_id, wallets]);

    const isInsufficientBalance = useMemo(() => {
        if (!selectedWallet || !debt || debt.type !== 'payable') return false;
        return Number(data.amount) > selectedWallet.balance;
    }, [selectedWallet, data.amount, debt]);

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

        post(route('debt-payments.store'), {
            onSuccess: () => {
                onClose();
                reset();
            },
        });
    };

    if (!debt) return null;

    return (
        <Transition show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[100]" onClose={onClose}>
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
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden bg-white p-12 shadow-2xl transition-all relative border border-[#1a2b4b]/5 rounded-[2rem]">
                                <div className="flex justify-between items-start mb-10">
                                    <div>
                                        <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Debt Reduction</p>
                                        <Dialog.Title className="text-3xl font-serif text-[#1a2b4b] uppercase italic">
                                            Pay Debt
                                        </Dialog.Title>
                                    </div>
                                    <button onClick={onClose} className="p-2 text-[#1a2b4b]/20 hover:text-[#1a2b4b] transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="mb-10 p-8 bg-[#f8f5f2]/50 border border-[#1a2b4b]/5">
                                    <p className="text-[9px] font-bold text-[#1a2b4b]/20 uppercase tracking-[0.3em] mb-2">Lender / Institution</p>
                                    <p className="text-[#1a2b4b] font-serif text-2xl italic uppercase">{debt.entity_name}</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-2">
                                        <CurrencyInput
                                            label="Payment Amount"
                                            value={data.amount}
                                            onChange={val => setData('amount', val)}
                                            error={errors.amount}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-end mb-1">
                                            <label className="block text-[10px] font-bold text-[#1a2b4b]/40 uppercase tracking-[0.2em]">Funding Source</label>
                                            {selectedWallet && (
                                                <span className={`text-[9px] font-bold uppercase tracking-wider ${isInsufficientBalance ? 'text-[#b24a31]' : 'text-[#1a2b4b]/40'}`}>
                                                    Balance: {formatCurrency(selectedWallet.balance)}
                                                </span>
                                            )}
                                        </div>
                                        <div className={`relative border-b pb-1 transition-colors ${isInsufficientBalance ? 'border-[#b24a31]' : 'border-[#1a2b4b]/10'}`}>
                                            <select 
                                                value={data.wallet_id}
                                                onChange={e => setData('wallet_id', e.target.value)}
                                                required
                                                className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 appearance-none cursor-pointer"
                                            >
                                                <option value="">Select Wallet</option>
                                                {wallets.map(w => (
                                                    <option key={w.id} value={w.id}>{w.name}</option>
                                                ))}
                                            </select>
                                            <WalletIcon className={`absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none ${isInsufficientBalance ? 'text-[#b24a31]' : 'text-[#1a2b4b]/10'}`} size={14} />
                                        </div>
                                        {isInsufficientBalance && (
                                            <div className="flex items-center gap-2 mt-2 text-[#b24a31]">
                                                <AlertCircle size={12} />
                                                <p className="text-[9px] font-black uppercase tracking-widest">Insufficient funds in selected account</p>
                                            </div>
                                        )}
                                        {errors.wallet_id && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.wallet_id}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold text-[#1a2b4b]/40 uppercase tracking-[0.2em]">Payment Date</label>
                                        <div className="relative border-b border-[#1a2b4b]/10 pb-1">
                                            <input
                                                type="date"
                                                value={data.date}
                                                onChange={e => setData('date', e.target.value)}
                                                required
                                                className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0"
                                            />
                                            <CalendarIcon className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1a2b4b]/10 pointer-events-none" size={14} />
                                        </div>
                                        {errors.date && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.date}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing || isInsufficientBalance}
                                        className={`w-full text-white text-[11px] font-bold tracking-[0.4em] uppercase py-5 transition-all shadow-xl mt-4 ${isInsufficientBalance ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#1a2b4b] hover:bg-[#1a2b4b]/95'}`}
                                    >
                                        {processing ? 'Processing...' : isInsufficientBalance ? 'Insufficient Funds' : 'Confirm Payment'}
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
