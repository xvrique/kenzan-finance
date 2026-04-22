import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            {/* Header */}
            <div className="mb-6 mt-0">
                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a2b4b]/60 mb-3">Kenzan Finance</h1>
                <h2 className="text-4xl font-['Newsreader'] font-medium text-[#1a2b4b] tracking-tight">Recovery</h2>
            </div>

            <div className="mb-8 text-xs font-bold leading-relaxed text-[#1a2b4b]/50">
                Forgot your password? No problem. Just let us know your email address and we will email you a password reset link.
            </div>

            {status && (
                <div className="mb-6 text-[10px] font-black uppercase tracking-widest text-[#b84d3d] bg-[#b84d3d]/5 p-4 border-l-2 border-[#b84d3d]">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="flex flex-col gap-6">
                {/* Email Field */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1a2b4b]/70" htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        placeholder="name@example.com"
                        required
                        className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 focus:border-[#1a2b4b] focus:ring-0 px-0 py-2 text-base font-medium text-[#1a2b4b] placeholder:text-[#1a2b4b]/30 outline-none transition-colors rounded-none appearance-none"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} />
                </div>

                {/* Action Button */}
                <button
                    className="mt-1 w-full bg-[#1a2b4b] text-white text-[10px] font-black uppercase tracking-[0.4em] py-5 px-6 hover:bg-[#b84d3d] transition-all duration-300 rounded-none cursor-pointer disabled:opacity-50"
                    disabled={processing}
                    type="submit"
                >
                    Send Reset Link
                </button>
            </form>

            {/* Secondary Action */}
            <div className="mt-6 pt-3 border-t border-[#1a2b4b]/10 flex justify-end">
                <Link
                    href={route('login')}
                    className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]/40 hover:text-[#b84d3d] transition-colors flex items-center gap-2 group"
                >
                    <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">←</span>
                    Back to Login
                </Link>
            </div>
        </GuestLayout>
    );
}
