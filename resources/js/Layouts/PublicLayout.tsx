import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import React from 'react';

interface Props {
    children: React.ReactNode;
}

export default function PublicLayout({ children }: Props) {
    return (
        <div className="min-h-screen bg-[#f8f5f2] font-['Manrope'] text-[#1a2b4b] relative overflow-hidden">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="mx-auto max-w-7xl h-full grid grid-cols-8 gap-0 border-x border-[#1a2b4b]/5">
                    {[...Array(7)].map((_, i) => (
                        <div key={i} className="border-r border-[#1a2b4b]/5 h-full" />
                    ))}
                </div>
            </div>

            {/* Navigation */}
            <nav className="relative z-50 px-12 py-8 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-4">
                    <img src="/assets/images/kenzan-logo.png" alt="Kenzan Logo" className="h-8 w-auto" />
                    <span className="text-sm font-bold tracking-[0.3em] uppercase">Kenzan</span>
                </Link>

                <div className="hidden lg:flex items-center gap-12">
                    {['Philosophy', 'Wealth', 'Advisory', 'Insights'].map((item) => (
                        <Link 
                            key={item} 
                            href={route(item.toLowerCase())} 
                            className={`text-[10px] font-bold tracking-[0.2em] uppercase hover:text-[#b24a31] transition-colors relative ${route().current(item.toLowerCase()) ? 'after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[1px] after:bg-[#1a2b4b]' : ''}`}
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                <Link 
                    href={route('login')} 
                    className="bg-[#1a2b4b] text-white text-[10px] font-bold tracking-[0.2em] uppercase px-8 py-3 hover:bg-[#1a2b4b]/90 transition-all"
                >
                    Sign In
                </Link>
            </nav>

            <main className="relative z-10">
                {children}
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-20 px-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 opacity-30">
                    <div>
                        <div className="mb-6">
                            <img src="/assets/images/kenzan-logo.png" alt="Kenzan Logo" className="h-6 w-auto grayscale" />
                        </div>
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase">Precision in every flow.</p>
                    </div>

                    <div className="flex gap-20">
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#b24a31]">Connect</p>
                            <ul className="space-y-3 text-[10px] font-bold tracking-[0.2em] uppercase">
                                <li><a href="#" className="hover:text-[#1a2b4b]">Instagram</a></li>
                                <li><a href="#" className="hover:text-[#1a2b4b]">Twitter</a></li>
                            </ul>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#b24a31]">Explore</p>
                            <ul className="space-y-3 text-[10px] font-bold tracking-[0.2em] uppercase">
                                <li><Link href={route('philosophy')} className="hover:text-[#1a2b4b]">Philosophy</Link></li>
                                <li><Link href={route('wealth')} className="hover:text-[#1a2b4b]">Wealth</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[#1a2b4b]/5 flex justify-between items-center opacity-20">
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase">&copy; 2024 Kenzan Finance</p>
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase italic">Designed for Clarity</p>
                </div>
            </footer>
        </div>
    );
}
