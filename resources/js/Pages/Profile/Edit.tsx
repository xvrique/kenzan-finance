import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { motion } from 'framer-motion';
import { User, Shield, Lock } from 'lucide-react';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    return (
        <AuthenticatedLayout>
            <Head title="Account Settings | Kenzan Finance" />

            <div className="max-w-7xl mx-auto px-12 pb-20 pt-8 space-y-16">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative overflow-hidden bg-white border border-[#1a2b4b]/5 p-16 rounded-sm shadow-[0_40px_80px_-20px_rgba(26,43,75,0.04)]">
                    <div className="absolute right-0 top-0 w-1/3 h-full grayscale opacity-[0.05] pointer-events-none select-none">
                        <img src="/assets/images/kenzan-macro.png" className="w-full h-full object-cover" alt="" />
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-[10px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-3">Settings</h1>
                        <div className="flex items-center gap-6">
                            <h2 className="text-6xl font-serif text-[#1a2b4b] uppercase italic tracking-tighter leading-none">Identity Control</h2>
                            <div className="h-[1px] w-20 bg-[#1a2b4b]/10 hidden md:block" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Sidebar / Aesthetic Panel */}
                    <div className="lg:col-span-4 space-y-12">
                        <div className="bg-white border border-[#1a2b4b]/5 p-12 rounded-sm relative overflow-hidden group shadow-sm">
                            <div className="absolute inset-0 grayscale opacity-[0.2] group-hover:opacity-[0.4] transition-opacity duration-1000">
                                <img src="/assets/images/Kanzen-3.png" className="w-full h-full object-cover" alt="" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                            <div className="relative z-10 space-y-4">
                                <span className="text-[9px] font-black tracking-[0.3em] text-[#1a2b4b]/40 uppercase italic">Financial Discipline</span>
                                <p className="text-sm font-serif text-[#1a2b4b] leading-relaxed">
                                    Your identity is the foundation of your financial strategy. Maintain clarity across all access points.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 opacity-30">
                            {[
                                { name: 'Profile Information', icon: <User size={14} /> },
                                { name: 'Security & Access', icon: <Lock size={14} /> },
                                { name: 'System Integrity', icon: <Shield size={14} /> },
                            ].map((item) => (
                                <div key={item.name} className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase">
                                    <span className="text-[#1a2b4b]">{item.icon}</span>
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Forms Section */}
                    <div className="lg:col-span-8 space-y-16">
                        <div className="bg-white border border-[#1a2b4b]/5 p-12 rounded-sm shadow-[0_20px_40px_-10px_rgba(26,43,75,0.02)] transition-all hover:shadow-md">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-xl"
                            />
                        </div>

                        <div className="bg-white border border-[#1a2b4b]/5 p-12 rounded-sm shadow-[0_20px_40px_-10px_rgba(26,43,75,0.02)] transition-all hover:shadow-md">
                            <UpdatePasswordForm className="max-w-xl" />
                        </div>

                        <div className="bg-white border border-[#1a2b4b]/5 p-12 rounded-sm shadow-[0_20px_40px_-10px_rgba(26,43,75,0.02)] transition-all hover:shadow-md">
                            <DeleteUserForm className="max-w-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
