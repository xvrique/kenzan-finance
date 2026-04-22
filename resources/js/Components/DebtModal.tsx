import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X, CreditCard, Activity, Calendar } from 'lucide-react';
import CurrencyInput from './CurrencyInput';

interface DebtData {
    id?: number;
    entity_name: string;
    total_amount: string | number;
    due_date: string;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    debt?: DebtData | null;
}

export default function DebtModal({ isOpen, onClose, debt }: Props) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        entity_name: '',
        type: 'payable',
        total_amount: '',
        due_date: '',
    });

    useEffect(() => {
        if (isOpen) {
            if (debt) {
                setData({
                    entity_name: debt.entity_name,
                    type: debt.type || 'payable',
                    total_amount: debt.total_amount.toString(),
                    due_date: debt.due_date,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, debt]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (debt) {
            put(route('debts.update', debt.id), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        } else {
            post(route('debts.store'), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        }
    };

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
                                        <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Liabilities Management</p>
                                        <Dialog.Title className="text-3xl font-serif text-[#1a2b4b] uppercase italic">
                                            {debt ? 'Edit Debt' : 'New Debt'}
                                        </Dialog.Title>
                                    </div>
                                    <button onClick={onClose} className="p-2 text-[#1a2b4b]/20 hover:text-[#1a2b4b] transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Institution / Entity</label>
                                        <input
                                            type="text"
                                            value={data.entity_name}
                                            onChange={e => setData('entity_name', e.target.value)}
                                            placeholder="e.g. Goldman Sachs, Private Loan"
                                            required
                                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-3 text-lg font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-all placeholder:text-[#1a2b4b]/10 outline-none"
                                        />
                                        {errors.entity_name && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.entity_name}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Debt Type</label>
                                        <select
                                            value={data.type}
                                            onChange={e => setData('type', e.target.value)}
                                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-3 text-sm font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-all outline-none uppercase tracking-widest italic"
                                        >
                                            <option value="payable">Payable (You owe money)</option>
                                            <option value="receivable">Receivable (Money owed to you)</option>
                                        </select>
                                        {errors.type && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.type}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <CurrencyInput
                                            label="Total Commitment"
                                            value={data.total_amount}
                                            onChange={val => setData('total_amount', val)}
                                            error={errors.total_amount}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Maturity Date</label>
                                        <div className="relative border-b border-[#1a2b4b]/10 pb-1">
                                            <input
                                                type="date"
                                                value={data.due_date}
                                                onChange={e => setData('due_date', e.target.value)}
                                                required
                                                className="w-full bg-transparent border-none p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0"
                                            />
                                            <Calendar className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1a2b4b]/10 pointer-events-none" size={14} />
                                        </div>
                                        {errors.due_date && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.due_date}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-[#1a2b4b] text-white text-[11px] font-bold tracking-[0.4em] uppercase py-5 hover:bg-[#1a2b4b]/95 transition-all shadow-xl disabled:opacity-50 mt-4"
                                    >
                                        {processing ? 'Processing...' : (debt ? 'Update Debt' : 'Register Debt')}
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
