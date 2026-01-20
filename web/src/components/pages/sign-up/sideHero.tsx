
import { Logo } from '@/components/common/ui';
import React from 'react';

export const SideHero: React.FC = () => {
    return (
        <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-center items-center p-12 bg-gradient-to-br from-[#1c2127] to-[#101922] border-r border-[#283039]">
            <div className="absolute top-10 left-10">
                <Logo />
            </div>

            <div className="max-w-md space-y-10">
                <div
                    className="w-full h-[260px] object-cover aspect-square bg-center bg-no-repeat bg-cover rounded-2xl shadow-2xl border border-white/5 transform hover:scale-[1.02] transition-transform duration-500"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqXg1x-YbBxGcK8cKUmLlW8k-o89Y-gPr_98EjbANjJo-1dNwaG_T3DNEY13PF1hac_PrFnjKSmQMHCNkmXYEgtvkCo4jLXJJufGPVILfPBh13GZA_YVwUq0UTkLnyncJsu-VKH-5Rra6WG1HLn-uQ5gTXCUWq4tYcOD9BPeCm2Ra2E5SqZjVh9z7fbaALOwBwc7zUXu3OeHy0eQkDmMgZfjkzRXQEADK7D-XxtP2DNzKFRSTmc1GedjU-89lLfJMFWyimK9gI_9ik")' }}
                    aria-label="Vibrant community-themed illustration"
                />

                <div className="space-y-5">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] font-display">
                        Your voice, <br />
                        <span className="text-[#137fec]">globally</span> connected.
                    </h1>
                    <p className="text-[#9dabb9] text-lg font-normal leading-">
                        Step into the unified pulse of the world. Share your stories, join discussions, and connect with people from every corner of the globe.
                    </p>
                </div>
            </div>

            <div className="absolute bottom-10 left-10 right-10 flex justify-between text-[#9dabb9] text-[10px] font-bold uppercase tracking-[0.2em]">
                <span>© 2024 Global Pulse Inc.</span>
                <div className="flex gap-6">
                    <a className="hover:text-[#137fec] transition-colors" href="#">Terms</a>
                    <a className="hover:text-[#137fec] transition-colors" href="#">Privacy</a>
                </div>
            </div>
        </div>
    );
};

