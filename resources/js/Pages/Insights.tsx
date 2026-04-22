import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Insights() {
    return (
        <PublicLayout>
            <Head title="Insights | Kenzan Finance" />
            <div className="max-w-7xl mx-auto px-12 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-[#b24a31]" />
                        <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Knowledge Flow</span>
                    </div>

                    <h1 className="text-[100px] leading-[0.9] font-serif mb-12 tracking-tight">
                        Global <br />
                        <span className="font-light">Insights</span>
                    </h1>

                    <div className="grid lg:grid-cols-3 gap-8 mb-20">
                        <div className="lg:col-span-2">
                            <div className="bg-white p-4 shadow-[0_50px_100px_-20px_rgba(26,43,75,0.1)] border border-gray-100">
                                <img src="/assets/images/Kanzen-5.png" alt="Featured Insight" className="w-full h-[400px] object-cover grayscale" />
                            </div>
                        </div>
                        <div className="flex flex-col justify-center">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-[1px] bg-[#b24a31]" />
                                <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Featured Analysis</span>
                            </div>
                            <h2 className="text-4xl font-serif mb-6 leading-tight">Architecture of the Modern Market</h2>
                            <p className="text-sm opacity-60 leading-relaxed font-serif">A deep dive into how intentionality in financial planning creates long-term stability.</p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-1 px-1 bg-[#1a2b4b]/5">
                        {[
                            { title: 'The Zen of Assets', date: 'APR 20, 2024' },
                            { title: 'Market Silence', date: 'APR 15, 2024' },
                            { title: 'Designing Debt', date: 'APR 08, 2024' },
                        ].map((post, i) => (
                            <div key={i} className="bg-white p-12 hover:bg-gray-50 transition-colors cursor-pointer group">
                                <p className="text-[9px] font-bold tracking-[0.3em] text-[#b24a31] uppercase mb-4">{post.date}</p>
                                <h3 className="text-3xl font-serif text-[#1a2b4b] group-hover:text-[#b24a31] transition-colors">{post.title}</h3>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
}
