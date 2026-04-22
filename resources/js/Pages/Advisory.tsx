import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Advisory() {
    return (
        <PublicLayout>
            <Head title="Advisory | Kenzan Finance" />
            <div className="max-w-7xl mx-auto px-12 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-[#b24a31]" />
                        <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Curated Intelligence</span>
                    </div>

                    <h1 className="text-[100px] leading-[0.9] font-serif mb-12 tracking-tight">
                        Personal <br />
                        <span className="font-light">Advisory</span>
                    </h1>

                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <p className="text-xl text-[#1a2b4b]/80 leading-relaxed font-serif">
                                Our advisory services are not mass-market. We provide curated insights and personalized financial architecture for those who value discretion and precision.
                            </p>
                            <div className="bg-[#1a2b4b] p-12 text-[#f8f5f2]">
                                <h3 className="text-2xl font-serif mb-6 italic">"Simplicity is the ultimate sophistication."</h3>
                                <p className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">Leonardo da Vinci</p>
                            </div>
                        </div>
                        <div className="bg-white p-4 shadow-[0_50px_100px_-20px_rgba(26,43,75,0.1)] border border-gray-100">
                            <img src="/assets/images/Kanzen-4.png" alt="Advisory" className="w-full grayscale" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
}
