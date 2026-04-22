import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Welcome() {
    return (
        <PublicLayout>
            <Head title="Premium Finance Experience" />

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-12 pt-8 pb-32 grid lg:grid-cols-2 gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[1px] bg-[#b24a31]" />
                        <span className="text-[10px] font-bold tracking-[0.3em] text-[#b24a31] uppercase">Est. 2024</span>
                    </div>

                    <h1 className="text-[100px] leading-[0.9] font-serif mb-10 tracking-tight">
                        The Art of <br />
                        <span className="font-light">Wealth Control</span>
                    </h1>

                    <p className="text-lg text-[#1a2b4b]/60 max-w-md mb-10 leading-relaxed font-serif">
                        Kenzan Finance is built on the idea that financial clarity should feel calm, precise, and empowering. Discipline through design.
                    </p>

                    <Link 
                        href={route('register')}
                        className="inline-flex items-center gap-8 bg-[#1a2b4b] text-white text-[11px] font-bold tracking-[0.3em] uppercase pl-10 pr-8 py-5 hover:gap-12 transition-all group"
                    >
                        Begin Journey
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative -mt-12 flex justify-center lg:justify-end"
                >
                    <div className="bg-white p-4 shadow-[0_50px_100px_-20px_rgba(26,43,75,0.15)] border border-gray-100 max-w-sm">
                        <img 
                            src="/assets/images/kenzan-ikebana.png" 
                            alt="Kenzan Art" 
                            className="w-full"
                        />
                        <div className="absolute top-8 left-8 w-12 h-12 bg-white/90 backdrop-blur border border-[#b24a31] flex items-center justify-center">
                            <span className="text-[#b24a31] font-serif text-xl">静</span>
                        </div>
                    </div>
                    
                    {/* Decorative element */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-[#1a2b4b]/5 -z-10" />
                </motion.div>
            </section>

            {/* Bento Section */}
            <section className="bg-[#1a2b4b] py-32 px-12 relative overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f8f5f2]/5" />
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-24"
                    >
                        <h2 className="text-6xl font-serif text-[#f8f5f2] leading-tight">
                            A New Kind of <br />
                            <span className="font-light">Financial Experience</span>
                        </h2>
                        <p className="text-[#f8f5f2]/40 mt-8 max-w-sm font-serif">
                            Kenzan Finance stands for a new kind of financial experience: smart, refined, and intentionally designed.
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-1 px-1 bg-[#f8f5f2]/10">
                        {[
                            { 
                                title: 'Refined', 
                                desc: 'User Interface', 
                                img: '/assets/images/Kanzen-1.png'
                            },
                            { 
                                title: 'Intentional', 
                                desc: 'Architecture', 
                                img: '/assets/images/Kanzen-2.png'
                            },
                            { 
                                title: 'Balanced', 
                                desc: 'Performance', 
                                img: '/assets/images/Kanzen-3.png'
                            }
                        ].map((feature, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: i * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-[#1a2b4b] p-12 aspect-square flex flex-col justify-between group hover:bg-[#1a2b4b]/80 transition-all cursor-pointer overflow-hidden relative"
                            >
                                <img 
                                    src={feature.img} 
                                    alt={feature.title}
                                    className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="relative z-10">
                                    <h3 className="text-4xl font-serif text-[#f8f5f2] mb-2">{feature.title}</h3>
                                    <p className="text-[10px] font-bold tracking-[0.3em] text-[#f8f5f2]/40 uppercase">{feature.desc}</p>
                                </div>
                                <div className="relative z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                                    <ArrowRight className="text-[#f8f5f2] w-8 h-8" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}