import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen flex flex-col bg-[#f8f5f2] font-['Manrope'] text-[#1a2b4b] selection:bg-[#1a2b4b] selection:text-white relative overflow-hidden">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="mx-auto max-w-7xl h-full grid grid-cols-8 gap-0 border-x border-[#1a2b4b]/5">
                    {[...Array(7)].map((_, i) => (
                        <div key={i} className="border-r border-[#1a2b4b]/5 h-full" />
                    ))}
                </div>
            </div>

            <main className="flex-grow flex items-center justify-center p-6 relative z-10">
                <div className="w-full max-w-[320px]">
                    <div className="bg-white p-8 shadow-[0_30px_60px_-15px_rgba(26,43,75,0.08)] relative border border-[#1a2b4b]/5">
                        <Link href="/" className="inline-block mb-10">
                            <img src="/assets/images/kenzan-logo.png" alt="Kenzan Logo" className="h-6 w-auto" />
                        </Link>
                        
                        {children}
                    </div>
                </div>
            </main>

            <footer className="absolute bottom-0 w-full py-12 relative z-10">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase">
                        Kenzan Finance &copy; 2024 &mdash; All Rights Reserved
                    </p>
                    <div className="flex gap-8">
                        {['Privacy', 'Terms', 'Support'].map((item) => (
                            <a key={item} href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:text-[#b24a31] transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
