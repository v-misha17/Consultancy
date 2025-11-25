import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden shadow-lg ${className}`} style={{ background: 'conic-gradient(from 210deg, #0f5cbb, #00a88f, #7dd3fc, #0f5cbb)' }}>
      <div className="absolute inset-[2px] rounded-full bg-white/10 backdrop-blur-sm"></div>
      <svg viewBox="0 0 40 40" className="w-7 h-7 relative z-10" aria-hidden="true">
        <path d="M7 20a13 13 0 0 1 26 0 10 10 0 0 1-18 6.5"
              fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth="2.2"
              strokeLinecap="round"/>
        <path d="M10 23c3.5-4.5 7.5-7 12-7.5 3-.3 5.7.3 8 1.6"
              fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3"
              strokeLinecap="round" />
        <circle cx="29.5" cy="15.9" r="2.1" fill="#fff"/>
      </svg>
    </div>
  );
};
