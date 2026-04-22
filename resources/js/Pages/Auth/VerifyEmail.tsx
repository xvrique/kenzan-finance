import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm({});

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Email Verification" />

            {/* Header */}
            <div className="mb-6 mt-0">
                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a2b4b]/60 mb-3">Kenzan Finance</h1>
                <h2 className="text-4xl font-['Newsreader'] font-medium text-[#1a2b4b] tracking-tight">Verification</h2>
            </div>

            <div className="mb-8 text-xs font-bold leading-relaxed text-[#1a2b4b]/50">
                Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn't receive the email, we will gladly send you another.
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-6 text-[10px] font-black uppercase tracking-widest text-[#b84d3d] bg-[#b84d3d]/5 p-4 border-l-2 border-[#b84d3d]">
                    A new verification link has been sent to the email address you provided during registration.
                </div>
            )}

            <form onSubmit={submit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <button 
                        className="w-full bg-[#1a2b4b] text-white text-[10px] font-black uppercase tracking-[0.4em] py-5 px-6 hover:bg-[#b84d3d] transition-all duration-300 rounded-none cursor-pointer disabled:opacity-50"
                        disabled={processing}
                        type="submit"
                    >
                        Resend Email
                    </button>

                    <div className="flex justify-between items-center pt-2">
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]/40 hover:text-[#b84d3d] transition-colors underline decoration-[#b84d3d]/30 underline-offset-4"
                        >
                            Log Out
                        </Link>
                    </div>
                </div>
            </form>
        </GuestLayout>
    );
}
