
"use client";
import { Input, SocialButton } from '@/components/common/ui';
import React, { useState } from 'react';


export const SignUpForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-start items-center p-6 sm:p-12 bg-[#101922] overflow-y-auto no-scrollbar">
      <div className="w-full max-w-[440px] flex flex-col gap-8 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        <div className="flex flex-col gap-2">
          <h2 className="text-white text-3xl font-bold tracking-tight font-display">Create an account</h2>
          <p className="text-[#9dabb9] text-sm font-normal">
            Already have an account? <a className="text-[#137fec] font-semibold hover:underline" href="#">Sign In</a>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <SocialButton 
            label="Google"
            icon={
              <img 
                alt="Google" 
                className="w-5 h-5" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD1Us2Skoj1D8-W0vL-08RoGCxqmk9uVyg3pAfm4LP5kGrO8pwBCe_IjIYu6Bg_3nlFuB_2IhWEdznuWRuc6tKtW3gSFu3QdXRRrfTd7xIF2DV4YsJH6M03tHvuHLIRO1jyLhqIG1-kJKpA0eeXR6gmqRi8BSTbjIzkp7GU_WnV9bZvSUMesqVVRWE2iptyN8JIccZ6-aFgZHer2Ks8DYj6vjmjLXOg39SDwpeNuj6DlrR_w0jXO-3p8X3qf891cBcTCE7DKkLsl7Y" 
              />
            }
          />
          <SocialButton 
            label="GitHub"
            icon={
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
            }
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="h-px bg-[#283039] flex-1"></div>
          <span className="text-[#9dabb9] text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">or sign up with email</span>
          <div className="h-px bg-[#283039] flex-1"></div>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <Input label="Full Name" placeholder="John Doe" required />
          <Input label="Email Address" type="email" placeholder="name@domain.com" required />
          <Input label="Username" placeholder="johndoe123" required />
          <Input 
            label="Password" 
            type={showPassword ? 'text' : 'password'} 
            placeholder="••••••••" 
            required 
            icon={showPassword ? 'visibility_off' : 'visibility'}
            onIconClick={() => setShowPassword(!showPassword)}
            helperText="Must be at least 8 characters with one special character."
          />

          <div className="flex items-start gap-3 pt-2">
            <input 
              className="mt-1 w-4 h-4 rounded border-[#3b4754] bg-[#1c2127] text-[#137fec] focus:ring-[#137fec] focus:ring-offset-[#101922]" 
              id="terms" 
              required 
              type="checkbox"
            />
            <label className="text-sm font-medium text-[#9dabb9] select-none cursor-pointer leading-relaxed" htmlFor="terms">
              I agree to the <a className="text-white underline hover:text-[#137fec] transition-colors" href="#">Terms & Conditions</a> and <a className="text-white underline hover:text-[#137fec] transition-colors" href="#">Privacy Policy</a>
            </label>
          </div>

          <button 
            className="w-full flex cursor-pointer items-center justify-center rounded-lg h-14 px-5 bg-[#137fec] hover:bg-[#137fec]/90 active:scale-[0.98] transition-all text-white text-base font-bold tracking-[0.015em] shadow-lg shadow-[#137fec]/20 mt-2" 
            type="submit"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-[#505f70] text-xs leading-relaxed px-4">
          Already part of our community? <a className="text-white font-semibold hover:text-[#137fec] transition-colors hover:underline" href="#">Sign In instead</a>
        </p>
      </div>
    </div>
  );
};

