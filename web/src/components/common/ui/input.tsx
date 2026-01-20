import { InputProps } from '@/components/types/types';
import React from 'react';

export const Input: React.FC<InputProps> = ({ label, icon, onIconClick, helperText, className, ...props }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-white text-sm font-semibold leading-normal">
        {label}
      </label>
      <div className="relative flex items-stretch">
        <input
          className={`form-input flex w-full rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#137fec]/50 border border-[#3b4754] bg-[#1c2127] focus:border-[#137fec] h-12 placeholder:text-[#505f70] px-4 text-base transition-all ${className || ''}`}
          {...props}
        />
        {icon && (
          <button
            type="button"
            onClick={onIconClick}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9dabb9] hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
          </button>
        )}
      </div>
      {helperText && (
        <p className="text-[10px] text-[#505f70]">{helperText}</p>
      )}
    </div>
  );
};
