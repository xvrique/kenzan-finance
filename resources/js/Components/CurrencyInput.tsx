import React, { useState, useEffect } from 'react';

interface Props {
    value: string | number;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    error?: string;
    label?: string;
}

export default function CurrencyInput({ value, onChange, placeholder = '0', className = '', error, label }: Props) {
    const [displayValue, setDisplayValue] = useState('');

    const formatDisplay = (val: string | number) => {
        const num = val.toString().replace(/[^0-9]/g, '');
        if (!num) return '';
        return new Intl.NumberFormat('id-ID').format(parseInt(num));
    };

    useEffect(() => {
        setDisplayValue(formatDisplay(value));
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/[^0-9]/g, '');
        onChange(rawValue);
    };

    return (
        <div className="space-y-2">
            {label && <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a2b4b]/40">{label}</label>}
            <div className="relative border-b border-[#1a2b4b]/10 pb-1">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-sm font-serif text-[#1a2b4b]/30">Rp</span>
                <input
                    type="text"
                    value={displayValue}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={`w-full bg-transparent border-none pl-8 py-2 text-lg font-serif text-[#1a2b4b] focus:ring-0 outline-none transition-all placeholder:text-[#1a2b4b]/10 ${className}`}
                />
            </div>
            {error && <p className="text-[#b24a31] text-[10px] font-bold uppercase tracking-wider mt-1">{error}</p>}
        </div>
    );
}
