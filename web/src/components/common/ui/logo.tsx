
import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="size-8 text-[#137fec]">
        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
        </svg>
      </div>
      <h2 className="text-white text-2xl font-bold leading-tight tracking-tight font-display">
        Global Pulse
      </h2>
    </div>
  );
};


