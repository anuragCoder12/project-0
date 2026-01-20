
import React from 'react';
import { SocialButtonProps } from '@/components/types/types';

export const SocialButton: React.FC<SocialButtonProps> = ({ icon, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex-1 flex items-center justify-center gap-3 bg-[#1c2127] border border-[#3b4754] hover:bg-[#283039] transition-all duration-200 rounded-lg py-3 px-4 text-white text-sm font-bold"
    >
      {icon}
      {label}
    </button>
  );
};

