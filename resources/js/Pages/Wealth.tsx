import PublicLayout from '@/Layouts/PublicLayout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Wealth() {
    return (
        <PublicLayout>
            <Head title="Wealth | Kenzan Finance" />
            <div className="max-w-7xl mx-auto px-12 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-[#b24a31]" />
                        <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Asset Nodes</span>
                    </div>

                    <h1 className="text-[100px] leading-[0.9] font-serif mb-12 tracking-tight">
                        Strategic <br />
                        <span className="font-light">Wealth</span>
                    </h1>

                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <p className="text-xl text-[#1a2b4b]/80 leading-relaxed font-serif mb-12">
                                True wealth is the ability to live life on your own terms. We help you map your assets into a cohesive ecosystem, ensuring that every "node" in your financial network is serving a specific purpose.
                            </p>
                            <div className="space-y-12">
                                <div className="border-t border-[#1a2b4b]/10 pt-8">
                                    <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4">Capital Flow</h3>
                                    <p className="text-sm opacity-60">Understanding the movement of value through your accounts with surgical precision.</p>
                                </div>
                                <div className="border-t border-[#1a2b4b]/10 pt-8">
                                    <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4">Risk Architecture</h3>
                                    <p className="text-sm opacity-60">Building a foundation that can withstand market shifts while maintaining aesthetic balance.</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-4 shadow-[0_50px_100px_-20px_rgba(26,43,75,0.1)] border border-gray-100">
                            <img src="/assets/images/kenzan-zen.png" alt="Wealth" className="w-full grayscale contrast-125" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
}
