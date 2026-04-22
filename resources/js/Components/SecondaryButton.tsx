import { ButtonHTMLAttributes } from 'react';

export default function SecondaryButton({
    type = 'button',
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            type={type}
            className={
                `inline-flex items-center rounded-xl border-2 border-[#1a2b4b]/10 bg-white px-6 py-3 text-[10px] font-black uppercase tracking-widest text-[#1a2b4b] shadow-sm transition-all duration-150 ease-in-out hover:bg-[#fcfaf7] hover:border-[#1a2b4b]/30 focus:outline-none disabled:opacity-25 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
