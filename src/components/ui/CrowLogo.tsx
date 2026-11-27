import React from 'react';

interface CrowLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export const CrowLogo: React.FC<CrowLogoProps> = ({
  className = '',
  size = 32,
  glow = true,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center transition-transform hover:scale-110 ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-md opacity-40 bg-gradient-to-tr from-cyan-400 to-indigo-500 pointer-events-none"
          style={{ transform: 'scale(1.2)' }}
        />
      )}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="crowBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="crowWingGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Faceted Head */}
        <polygon
          points="50,14 68,34 50,48 32,34"
          fill="url(#crowBodyGrad)"
          stroke="#E2E8F0"
          strokeWidth="0.75"
        />
        {/* Right Wing Primary */}
        <polygon
          points="68,34 94,36 78,52 50,48"
          fill="#38BDF8"
          fillOpacity="0.85"
          stroke="#93C5FD"
          strokeWidth="0.75"
        />
        {/* Lower Body */}
        <polygon
          points="50,48 78,52 82,72 50,62"
          fill="url(#crowBodyGrad)"
          fillOpacity="0.75"
          stroke="#60A5FA"
          strokeWidth="0.75"
        />
        {/* Left Wing Facet */}
        <polygon
          points="50,48 50,62 16,72 22,48"
          fill="url(#crowWingGrad)"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <polygon
          points="32,34 50,48 22,48 8,36"
          fill="#1E293B"
          stroke="#60A5FA"
          strokeWidth="1"
        />
        {/* Beak with acid lime glow */}
        <polygon
          points="68,34 98,34 76,42"
          fill="#C6FF3D"
        />
        {/* Cyber Eye */}
        <circle cx="64" cy="32" r="2.5" fill="#C6FF3D" />
        {/* Tail */}
        <polygon
          points="50,62 60,86 50,80 40,86"
          fill="url(#crowBodyGrad)"
          stroke="#93C5FD"
          strokeWidth="0.5"
        />
      </svg>
    </div>
  );
};
