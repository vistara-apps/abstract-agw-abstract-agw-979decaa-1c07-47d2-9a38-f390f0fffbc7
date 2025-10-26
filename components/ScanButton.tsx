'use client';

import type { ReactNode } from 'react';

interface ScanButtonProps {
  onClick: () => void;
  icon: ReactNode;
  label: string;
  variant?: 'primary' | 'loading' | 'disabled';
  disabled?: boolean;
}

export function ScanButton({ 
  onClick, 
  icon, 
  label, 
  variant = 'primary',
  disabled = false 
}: ScanButtonProps) {
  const baseClasses = "px-8 py-6 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl flex flex-col items-center space-y-2";
  
  const variantClasses = {
    primary: "bg-green-500 hover:bg-green-600 text-white",
    loading: "bg-gray-500 text-white cursor-not-allowed",
    disabled: "bg-gray-700 text-gray-400 cursor-not-allowed",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || variant === 'loading' || variant === 'disabled'}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
