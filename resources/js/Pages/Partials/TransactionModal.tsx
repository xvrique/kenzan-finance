import { Fragment, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X, TrendingUp, TrendingDown, Wallet, Tag, FileText, Calendar } from 'lucide-react';

interface Category {
    id: number;
    name: string;
    type: 'income' | 'expense';
}

interface Wallet {
    id: number;
    name: string;
    balance: number;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    wallets: Wallet[];
    categories: Category[];
}

export default function TransactionModal({ isOpen, onClose, wallets, categories }: Props) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        amount: '',
        type: 'expense' as 'income' | 'expense',
        category_id: '',
        wallet_id: '',
        date: new Date().toISOString().split('T')[0],
        note: '',
    });

    const filteredCategories = categories.filter(c => c.type === data.type);

    useEffect(() => {
        if (isOpen) {
            reset();
            clearErrors();
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('transactions.store'), {
            onSuccess: () => {
                onClose();
                reset();
            },
        });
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
                            <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-3xl bg-white p-8 shadow-2xl transition-all relative">
                                <div className="flex justify-between items-center mb-8">
                                    <Dialog.Title className="text-xl font-bold text-gray-900">
                                        Tambah Transaksi
                                    </Dialog.Title>
                                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Type Selection */}
                                    <div className="flex p-1 bg-gray-100 rounded-xl">
                                        <button
                                            type="button"
                                            onClick={() => setData('type', 'expense')}
                                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                                                data.type === 'expense' 
                                                ? 'bg-white text-red-600 shadow-sm' 
                                                : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                        >
                                            <TrendingDown size={16} /> Pengeluaran
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setData('type', 'income')}
                                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                                                data.type === 'income' 
                                                ? 'bg-white text-emerald-600 shadow-sm' 
                                                : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                        >
                                            <TrendingUp size={16} /> Pemasukan
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1">Jumlah</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-gray-400">Rp</span>
                                                <input
                                                    type="number"
                                                    value={data.amount}
                                                    onChange={e => setData('amount', e.target.value)}
                                                    placeholder="0"
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-2xl font-bold text-gray-900 focus:border-blue-600 focus:ring-0 outline-none transition-all"
                                                />
                                            </div>
                                            {errors.amount && <p className="text-red-600 text-xs mt-1 ml-1">{errors.amount}</p>}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1 flex items-center gap-2">
                                                    <Wallet size={12} /> Dompet
                                                </label>
                                                <select
                                                    value={data.wallet_id}
                                                    onChange={e => setData('wallet_id', e.target.value)}
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-semibold text-gray-700 focus:border-blue-600 focus:ring-0 outline-none cursor-pointer"
                                                >
                                                    <option value="">Pilih Dompet</option>
                                                    {wallets.map(w => (
                                                        <option key={w.id} value={w.id}>{w.name}</option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1 flex items-center gap-2">
                                                    <Tag size={12} /> Kategori
                                                </label>
                                                <select
                                                    value={data.category_id}
                                                    onChange={e => setData('category_id', e.target.value)}
                                                    required
                                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-semibold text-gray-700 focus:border-blue-600 focus:ring-0 outline-none cursor-pointer"
                                                >
                                                    <option value="">Pilih Kategori</option>
                                                    {filteredCategories.map(c => (
                                                        <option key={c.id} value={c.id}>{c.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1 flex items-center gap-2">
                                                <Calendar size={12} /> Tanggal
                                            </label>
                                            <input
                                                type="date"
                                                value={data.date}
                                                onChange={e => setData('date', e.target.value)}
                                                required
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-semibold text-gray-700 focus:border-blue-600 focus:ring-0 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-1 flex items-center gap-2">
                                                <FileText size={12} /> Catatan
                                            </label>
                                            <textarea
                                                value={data.note}
                                                onChange={e => setData('note', e.target.value)}
                                                placeholder="Keterangan transaksi..."
                                                rows={3}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm font-medium text-gray-700 focus:border-blue-600 focus:ring-0 outline-none transition-all resize-none"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan Transaksi'}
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
