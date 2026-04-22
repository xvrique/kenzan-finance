import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function ConfirmPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Confirm Password" />

            {/* Header */}
            <div className="mb-6 mt-0">
                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a2b4b]/60 mb-3">Kenzan Finance</h1>
                <h2 className="text-4xl font-['Newsreader'] font-medium text-[#1a2b4b] tracking-tight">Verification</h2>
            </div>

            <div className="mb-8 text-xs font-bold leading-relaxed text-[#1a2b4b]/50">
                This is a secure area of the application. Please confirm your password before continuing.
            </div>

            <form onSubmit={submit} className="flex flex-col gap-6">
                {/* Password Field */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1a2b4b]/70" htmlFor="password">Password</label>
                    <div className="relative">
                        <input 
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            placeholder="••••••••"
                            required
                            className="w-full bg-transparent border-0 border-b border-[#1a2b4b]/10 focus:border-[#1a2b4b] focus:ring-0 px-0 py-2 text-base font-medium text-[#1a2b4b] placeholder:text-[#1a2b4b]/30 outline-none transition-colors rounded-none tracking-widest appearance-none"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1a2b4b]/30 hover:text-[#1a2b4b] transition-colors"
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    <InputError message={errors.password} />
                </div>

                {/* Action Button */}
                <button 
                    className="mt-1 w-full bg-[#1a2b4b] text-white text-[10px] font-black uppercase tracking-[0.4em] py-5 px-6 hover:bg-[#b84d3d] transition-all duration-300 rounded-none cursor-pointer disabled:opacity-50"
                    disabled={processing}
                    type="submit"
                >
                    Confirm
                </button>
            </form>
        </GuestLayout>
    );
}
