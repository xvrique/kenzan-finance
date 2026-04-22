import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X, Wallet as WalletIcon, CreditCard, Banknote, Landmark, Activity } from 'lucide-react';
import CurrencyInput from './CurrencyInput';

interface WalletData {
    id?: number;
    name: string;
    type: 'bank' | 'cash' | 'crypto' | 'e-wallet';
    balance: string | number;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    wallet?: WalletData | null;
}

export default function WalletModal({ isOpen, onClose, wallet }: Props) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        type: 'bank' as 'bank' | 'cash' | 'crypto' | 'e-wallet',
        balance: '0',
    });

    useEffect(() => {
        if (isOpen) {
            if (wallet) {
                setData({
                    name: wallet.name,
                    type: wallet.type,
                    balance: wallet.balance.toString(),
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, wallet]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (wallet) {
            put(route('wallets.update', wallet.id), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        } else {
            post(route('wallets.store'), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        }
    };

    const types = [
        { id: 'bank', label: 'Bank', icon: Landmark },
        { id: 'cash', label: 'Cash', icon: Banknote },
        { id: 'e-wallet', label: 'E-Wallet', icon: CreditCard },
        { id: 'crypto', label: 'Crypto', icon: Activity },
    ];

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
                    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" />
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
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden bg-white p-12 shadow-2xl transition-all relative border border-[#1a2b4b]/5">
                                <div className="flex justify-between items-start mb-10">
                                    <div>
                                        <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Wallet Definition</p>
                                        <Dialog.Title className="text-3xl font-serif text-[#1a2b4b] uppercase italic">
                                            {wallet ? 'Edit Wallet' : 'New Wallet'}
                                        </Dialog.Title>
                                    </div>
                                    <button onClick={onClose} className="p-2 text-[#1a2b4b]/20 hover:text-[#1a2b4b] transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Wallet Name</label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            placeholder="e.g. Daily Cash, Main Bank"
                                            required
                                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-3 text-lg font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-all placeholder:text-[#1a2b4b]/10 outline-none"
                                        />
                                        {errors.name && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.name}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <CurrencyInput
                                            label="Opening Balance"
                                            value={data.balance}
                                            onChange={val => setData('balance', val)}
                                            error={errors.balance}
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Asset Type</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {[
                                                { id: 'bank', label: 'Bank', icon: Landmark },
                                                { id: 'cash', label: 'Cash', icon: Banknote },
                                                { id: 'e-wallet', label: 'E-Wallet', icon: CreditCard },
                                                { id: 'crypto', label: 'Crypto', icon: Activity },
                                            ].map((type) => (
                                                <button
                                                    key={type.id}
                                                    type="button"
                                                    onClick={() => setData('type', type.id as any)}
                                                    className={`flex items-center gap-3 p-4 border transition-all text-[10px] font-bold uppercase tracking-[0.2em] ${
                                                        data.type === type.id 
                                                        ? 'bg-[#1a2b4b] border-[#1a2b4b] text-white shadow-lg' 
                                                        : 'bg-transparent border-[#1a2b4b]/10 text-[#1a2b4b]/40 hover:border-[#1a2b4b]/30'
                                                    }`}
                                                >
                                                    <type.icon size={14} /> {type.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-[#1a2b4b] text-white text-[11px] font-bold tracking-[0.4em] uppercase py-5 hover:bg-[#1a2b4b]/95 transition-all shadow-xl disabled:opacity-50 mt-4"
                                    >
                                        {processing ? 'Processing...' : (wallet ? 'Update Wallet' : 'Register Wallet')}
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
