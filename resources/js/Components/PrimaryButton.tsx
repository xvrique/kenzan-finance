import { ButtonHTMLAttributes } from 'react';

export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center rounded-xl border border-transparent bg-[#1a2b4b] px-6 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-all duration-150 ease-in-out hover:bg-[#b84d3d] focus:bg-[#b84d3d] focus:outline-none shadow-lg active:scale-95 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
