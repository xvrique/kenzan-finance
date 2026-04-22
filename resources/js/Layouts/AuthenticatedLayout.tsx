import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import { Toaster } from 'sonner';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-[#f8f5f2] text-[#1a2b4b] font-['Manrope'] selection:bg-[#1a2b4b] selection:text-white relative overflow-hidden">
            {/* Ambient Background Elements */}
            <div className="fixed top-0 right-0 w-[800px] h-[800px] opacity-[0.015] pointer-events-none grayscale translate-x-1/4 -translate-y-1/4">
                <img src="/assets/images/kenzan-zen.png" className="w-full h-full object-contain" alt="" />
            </div>
            <div className="fixed bottom-0 left-0 w-[600px] h-[600px] opacity-[0.015] pointer-events-none grayscale -translate-x-1/4 translate-y-1/4">
                <img src="/assets/images/kenzan-ikebana.png" className="w-full h-full object-contain" alt="" />
            </div>

            <Toaster position="top-right" expand={true} richColors theme="light" />
            
            <style>{`
                ::-webkit-scrollbar { width: 4px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: #1a2b4b10; border-radius: 10px; }
                ::-webkit-scrollbar-thumb:hover { background: #1a2b4b20; }
                html { scroll-behavior: smooth; }
            `}</style>

            {/* Top Navigation Bar */}
            <nav className="sticky top-0 z-50 bg-[#f8f5f2]/80 backdrop-blur-md border-b border-[#1a2b4b]/5 h-[80px]">
                <div className="mx-auto max-w-7xl h-full px-6 lg:px-12">
                    <div className="flex h-full justify-between items-center">
                        <div className="flex items-center gap-12">
                            <Link href="/" className="flex items-center gap-4 group">
                                <div className="p-2 bg-[#1a2b4b] rounded-sm group-hover:scale-110 transition-transform">
                                    <img src="/assets/images/kenzan-logo.png" alt="Kenzan" className="h-4 w-auto invert" />
                                </div>
                                <span className="text-[13px] font-black tracking-[0.4em] uppercase text-[#1a2b4b]">Kenzan</span>
                            </Link>

                            <div className="hidden lg:flex items-center space-x-10">
                                {[
                                    { name: 'Dashboard', route: 'dashboard' },
                                    { name: 'Accounts', route: 'wallets.index' },
                                    { name: 'Categories', route: 'categories.index' },
                                    { name: 'Transactions', route: 'transactions.index' },
                                    { name: 'Insights', route: 'analytics.index' },
                                ].map((item) => (
                                    <Link
                                        key={item.name}
                                        href={route(item.route)}
                                        className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all relative py-2 px-2 ${
                                            route().current(item.route) 
                                            ? 'text-[#1a2b4b] border-b-2 border-[#1a2b4b]' 
                                            : 'text-[#1a2b4b]/40 hover:text-[#1a2b4b]'
                                        }`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 max-w-md mx-12 hidden md:block">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none opacity-20 group-focus-within:opacity-100 transition-opacity">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input 
                                    type="text" 
                                    placeholder="Search command..."
                                    className="block w-full bg-[#1a2b4b]/5 border-none rounded-full py-2 pl-12 pr-4 text-[11px] font-bold tracking-widest uppercase placeholder:text-[#1a2b4b]/20 focus:ring-1 focus:ring-[#1a2b4b]/10 focus:bg-white transition-all"
                                />
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center gap-6">
                            <button className="p-2 text-[#1a2b4b]/30 hover:text-[#1a2b4b] transition-colors relative">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#b24a31] rounded-full" />
                            </button>
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-3 bg-[#1a2b4b]/5 px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase text-[#1a2b4b] hover:bg-[#1a2b4b]/10 transition-all rounded-full"
                                    >
                                        {user.name}
                                        <svg className="h-3 w-3 opacity-40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content contentClasses="py-2 bg-white border border-[#1a2b4b]/5 shadow-xl rounded-none">
                                    <Dropdown.Link href={route('profile.edit')} className="text-[10px] font-bold tracking-[0.2em] uppercase px-6 py-3">
                                        Profile
                                    </Dropdown.Link>
                                    <Dropdown.Link href={route('logout')} method="post" as="button" className="text-[10px] font-bold tracking-[0.2em] uppercase px-6 py-3 w-full text-left text-[#b24a31]">
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 pt-12">
                {children}
            </main>

            <footer className="relative z-10 py-20 px-12 opacity-30">
                <div className="mx-auto max-w-7xl flex justify-between items-center border-t border-[#1a2b4b]/5 pt-8">
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase">Kenzan Finance &copy; 2024</p>
                    <p className="text-[9px] font-bold tracking-[0.3em] uppercase italic">Financial Discipline through Design</p>
                </div>
            </footer>
        </div>
    );
}
