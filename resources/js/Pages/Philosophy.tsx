import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Philosophy() {
    return (
        <PublicLayout>
            <Head title="Philosophy | Kenzan Finance" />
            <div className="max-w-7xl mx-auto px-12 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-[#b24a31]" />
                        <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Discipline Through Design</span>
                    </div>

                    <h1 className="text-[100px] leading-[0.9] font-serif mb-12 tracking-tight">
                        Our <br />
                        <span className="font-light">Philosophy</span>
                    </h1>

                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <p className="text-xl text-[#1a2b4b]/80 leading-relaxed font-serif">
                                At Kenzan, we believe that the structure of your financial life should mirror the elegance of nature. Just as a kenzan provides the hidden strength to support a beautiful ikebana arrangement, our platform provides the structural integrity to support your financial future.
                            </p>
                            <p className="text-xl text-[#1a2b4b]/60 leading-relaxed font-serif">
                                Wealth is not merely about accumulation, but about the intentional placement of every asset. We prioritize clarity over complexity, and precision over noise.
                            </p>
                        </div>
                        <div className="bg-white p-4 shadow-[0_50px_100px_-20px_rgba(26,43,75,0.1)] border border-gray-100">
                            <img src="/assets/images/kenzan-macro.png" alt="Philosophy" className="w-full grayscale contrast-125" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
}
