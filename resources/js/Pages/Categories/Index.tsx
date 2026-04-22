import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Tag, Plus, TrendingUp, TrendingDown, Trash2, Pencil, Activity, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CategoryModal from '@/Components/CategoryModal';

interface Category {
    id: number;
    name: string;
    type: 'income' | 'expense';
    transactions_count?: number;
}

interface Props {
    categories: Category[];
}

export default function Index({ categories }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    
    const { delete: destroy } = useForm();

    const incomeCategories = categories.filter(c => c.type === 'income');
    const expenseCategories = categories.filter(c => c.type === 'expense');

    const handleEdit = (category: Category) => {
        setEditingCategory(category);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this category? Associated records will be preserved but the category will be removed from selection.')) {
            destroy(route('categories.destroy', id));
        }
    };

    const openCreateModal = () => {
        setEditingCategory(null);
        setIsModalOpen(true);
    };

    const CategoryCard = React.forwardRef<HTMLDivElement, { category: Category }>(({ category }, ref) => (
        <motion.div 
            ref={ref}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group relative bg-white border border-[#1a2b4b]/5 p-8 shadow-[0_10px_40px_-15px_rgba(26,43,75,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(26,43,75,0.1)] transition-all overflow-hidden rounded-sm"
        >
            {/* Background Accent */}
            <div className={`absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700 pointer-events-none`}>
                {category.type === 'income' ? <ArrowUpRight size={120} /> : <ArrowDownLeft size={120} />}
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-10">
                    <div className={`p-3 border ${category.type === 'income' ? 'bg-[#1a2b4b]/5 border-[#1a2b4b]/10' : 'bg-[#b24a31]/5 border-[#b24a31]/10'}`}>
                        <Tag size={14} className={category.type === 'income' ? 'text-[#1a2b4b]' : 'text-[#b24a31]'} />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0">
                        <button 
                            onClick={() => handleEdit(category)} 
                            className="p-2 text-[#1a2b4b]/20 hover:text-[#1a2b4b] hover:bg-[#f8f5f2] transition-all rounded-sm"
                            title="Edit"
                        >
                            <Pencil size={12} />
                        </button>
                        <button 
                            onClick={() => handleDelete(category.id)} 
                            className="p-2 text-[#1a2b4b]/20 hover:text-[#b24a31] hover:bg-[#b24a31]/5 transition-all rounded-sm"
                            title="Delete"
                        >
                            <Trash2 size={12} />
                        </button>
                    </div>
                </div>

                <h4 className="text-[13px] font-bold tracking-[0.15em] text-[#1a2b4b] uppercase mb-4 group-hover:translate-x-1 transition-transform">{category.name}</h4>
                
                <div className="flex items-center gap-3">
                    <Activity size={10} className="text-[#1a2b4b]/20" />
                    <span className="text-[9px] font-black tracking-widest text-[#1a2b4b]/30 uppercase">
                        {category.transactions_count || 0} Transactions
                    </span>
                </div>
            </div>

            {/* Bottom highlight bar */}
            <div className={`absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500 scale-x-0 group-hover:scale-x-100 ${category.type === 'income' ? 'bg-[#1a2b4b]' : 'bg-[#b24a31]'}`} />
        </motion.div>
    ));

    return (
        <AuthenticatedLayout>
            <Head title="Categories | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-12 space-y-16 pb-20 pt-8">
                {/* Categories Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative overflow-hidden bg-white border border-[#1a2b4b]/5 p-16 rounded-sm shadow-[0_40px_80px_-20px_rgba(26,43,75,0.04)]">
                    <div className="absolute right-0 top-0 w-1/3 h-full grayscale opacity-[0.05] pointer-events-none select-none">
                        <img src="/assets/images/kenzan-macro.png" className="w-full h-full object-cover" alt="" />
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3">Category Management</h1>
                        <div className="flex items-center gap-6">
                            <h2 className="text-6xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">Categories</h2>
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
                            <Plus size={16} /> New Category
                        </motion.button>
                    </div>
                </div>

                <div className="space-y-24">
                    {/* Income Flow */}
                    <section>
                        <div className="flex items-center justify-between mb-12">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-[1px] bg-[#1a2b4b]/20" />
                                <h3 className="text-[11px] font-black text-[#1a2b4b] uppercase tracking-[0.4em]">Income Categories</h3>
                            </div>
                            <span className="text-[9px] font-bold text-[#1a2b4b]/30 uppercase tracking-widest bg-white border border-[#1a2b4b]/5 px-3 py-1">
                                {incomeCategories.length} Categories
                            </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                            <AnimatePresence mode="popLayout">
                                {incomeCategories.map((category) => (
                                    <CategoryCard key={category.id} category={category} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </section>

                    {/* Aesthetic Interstitial */}
                    <div className="h-[1px] w-full bg-[#1a2b4b]/5 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#fdfaf7] px-8 py-2">
                            <Activity size={12} className="text-[#1a2b4b]/20" />
                        </div>
                    </div>

                    {/* Expense Flow */}
                    <section>
                        <div className="flex items-center justify-between mb-12">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-[1px] bg-[#b24a31]/20" />
                                <h3 className="text-[11px] font-black text-[#b24a31] uppercase tracking-[0.4em]">Expense Categories</h3>
                            </div>
                            <span className="text-[9px] font-bold text-[#b24a31]/30 uppercase tracking-widest bg-white border border-[#b24a31]/5 px-3 py-1">
                                {expenseCategories.length} Categories
                            </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                            <AnimatePresence mode="popLayout">
                                {expenseCategories.map((category) => (
                                    <CategoryCard key={category.id} category={category} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </section>
                </div>
            </div>

            <CategoryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                category={editingCategory}
            />
        </AuthenticatedLayout>
    );
}
