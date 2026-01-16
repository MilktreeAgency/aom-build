import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg tracking-wide active:scale-95";
  
  const variants = {
    primary: "bg-accent-500 hover:bg-accent-400 text-navy-950 shadow-lg shadow-accent-500/20 border border-transparent hover:shadow-accent-500/40",
    secondary: "bg-navy-900 hover:bg-navy-800 text-white shadow-lg shadow-navy-900/20 border border-transparent",
    outline: "bg-transparent border-2 border-slate-200 text-slate-700 hover:border-accent-500 hover:text-accent-600",
    ghost: "bg-transparent text-white/80 hover:text-white hover:bg-white/10"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
};