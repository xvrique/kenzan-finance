import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X, Tag, TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface CategoryData {
    id?: number;
    name: string;
    type: 'income' | 'expense';
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    category?: CategoryData | null;
}

export default function CategoryModal({ isOpen, onClose, category }: Props) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        type: 'expense' as 'income' | 'expense',
    });

    useEffect(() => {
        if (isOpen) {
            if (category) {
                setData({
                    name: category.name,
                    type: category.type,
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, category]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (category) {
            put(route('categories.update', category.id), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
            });
        } else {
            post(route('categories.store'), {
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
                                        <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Category Definition</p>
                                        <Dialog.Title className="text-3xl font-serif text-[#1a2b4b] uppercase italic">
                                            {category ? 'Edit Category' : 'New Category'}
                                        </Dialog.Title>
                                    </div>
                                    <button onClick={onClose} className="p-2 text-[#1a2b4b]/20 hover:text-[#1a2b4b] transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Category Name</label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            placeholder="e.g. Investments, Dividends, Essentials"
                                            required
                                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-3 text-lg font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-all placeholder:text-[#1a2b4b]/10 outline-none"
                                        />
                                        {errors.name && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.name}</p>}
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase">Economic Flow</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                type="button"
                                                onClick={() => setData('type', 'expense')}
                                                className={`flex items-center justify-center gap-3 py-4 border transition-all text-[10px] font-bold uppercase tracking-[0.2em] ${
                                                    data.type === 'expense' 
                                                    ? 'bg-[#1a2b4b] border-[#1a2b4b] text-white' 
                                                    : 'bg-transparent border-[#1a2b4b]/10 text-[#1a2b4b]/40 hover:border-[#1a2b4b]/30'
                                                }`}
                                            >
                                                <TrendingDown size={14} /> Outflow
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('type', 'income')}
                                                className={`flex items-center justify-center gap-3 py-4 border transition-all text-[10px] font-bold uppercase tracking-[0.2em] ${
                                                    data.type === 'income' 
                                                    ? 'bg-[#1a2b4b] border-[#1a2b4b] text-white' 
                                                    : 'bg-transparent border-[#1a2b4b]/10 text-[#1a2b4b]/40 hover:border-[#1a2b4b]/30'
                                                }`}
                                            >
                                                <TrendingUp size={14} /> Inflow
                                            </button>
                                        </div>
                                        {errors.type && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{errors.type}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-[#1a2b4b] text-white text-[11px] font-bold tracking-[0.4em] uppercase py-5 hover:bg-[#1a2b4b]/95 transition-all shadow-xl disabled:opacity-50"
                                    >
                                        {processing ? 'Processing...' : (category ? 'Update Definition' : 'Define Category')}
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
