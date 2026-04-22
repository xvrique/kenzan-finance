import { ImgHTMLAttributes } from 'react';

export default function ApplicationLogo(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img 
            {...props} 
            src="/assets/images/kenzan-logo.png" 
            alt="Kenzan Finance Logo" 
            className={`object-contain ${props.className || ''}`}
        />
    );
}
