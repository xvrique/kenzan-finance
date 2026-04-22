import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Create Account" />

            <div className="mb-8">
                <p className="text-[9px] font-black tracking-[0.4em] text-[#1a2b4b]/20 uppercase mb-2">Registration</p>
                <h2 className="text-3xl font-serif text-[#1a2b4b] uppercase italic">Join Kenzan</h2>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div className="space-y-1">
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase" htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        required
                        autoComplete="name"
                        className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-colors placeholder:text-[#1a2b4b]/10 outline-none"
                        onChange={(e) => setData('name', e.target.value)}
                    />
                    <InputError message={errors.name} className="mt-1" />
                </div>

                <div className="space-y-1">
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase" htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        required
                        autoComplete="email"
                        className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-colors placeholder:text-[#1a2b4b]/10 outline-none"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-1" />
                </div>

                <div className="space-y-1">
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase" htmlFor="password">Password</label>
                    <div className="relative flex items-center">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            required
                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-colors placeholder:text-[#1a2b4b]/10 outline-none"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-0 text-[#1a2b4b]/10 hover:text-[#1a2b4b] transition-colors"
                        >
                            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                    </div>
                    <InputError message={errors.password} className="mt-1" />
                </div>

                <div className="space-y-1">
                    <label className="block text-[10px] font-bold tracking-[0.2em] text-[#1a2b4b]/40 uppercase" htmlFor="password_confirmation">Confirm</label>
                    <div className="relative flex items-center">
                        <input
                            id="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            required
                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 p-0 py-2 text-base font-serif text-[#1a2b4b] focus:ring-0 focus:border-[#1a2b4b] transition-colors placeholder:text-[#1a2b4b]/10 outline-none"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-0 text-[#1a2b4b]/10 hover:text-[#1a2b4b] transition-colors"
                        >
                            {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                    </div>
                </div>

                <button
                    className="w-full bg-[#1a2b4b] text-white text-[10px] font-bold tracking-[0.4em] uppercase py-5 hover:bg-[#1a2b4b]/95 transition-all disabled:opacity-50 shadow-lg mt-4"
                    disabled={processing}
                    type="submit"
                >
                    Create Account
                </button>
            </form>

            <div className="mt-10 pt-8 border-t border-[#1a2b4b]/5 flex flex-col gap-4">
                <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.2em] uppercase">
                    <span className="text-[#1a2b4b]/20 italic">Member?</span>
                    <Link
                        href={route('login')}
                        className="text-[#b24a31] hover:text-[#b24a31]/80 transition-all flex items-center gap-2 group"
                    >
                        <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" /> Authenticate
                    </Link>
                </div>
            </div>
        </GuestLayout>
    );
}
