import React from 'react';
import logoImg from '../../assets/logo.jpg';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-11 sm:h-12',
    md: 'h-14 sm:h-16',
    lg: 'h-20 sm:h-24',
    hero: 'h-32 sm:h-44 md:h-52',
  };

  return (
    <a href="#home" id="brand-logo-link" className={`inline-flex items-center group select-none ${className}`}>
      <img
        src={logoImg}
        alt="Thekkamalai Transport Official Logo"
        className={`${sizeClasses[size]} w-auto object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-xl rounded-xl`}
      />
    </a>
  );
};

