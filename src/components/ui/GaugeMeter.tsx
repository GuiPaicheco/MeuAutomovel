import React from 'react';

interface GaugeMeterProps {
  ratio: number; // e.g. 0.69 (69%)
  threshold?: number; // default 0.70 (70%)
}

export const GaugeMeter: React.FC<GaugeMeterProps> = ({ 
  ratio, 
  threshold = 0.70 
}) => {
  // Clamp ratio between 0.50 and 0.90 for gauge display
  const clampedRatio = Math.min(0.90, Math.max(0.50, ratio));
  // Map [0.50, 0.90] to [-90deg, 90deg]
  const angle = ((clampedRatio - 0.50) / 0.40) * 180 - 90;

  return (
    <div className="relative w-36 h-20 mx-auto flex items-end justify-center overflow-hidden">
      <svg viewBox="0 0 160 90" className="w-full h-full">
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />   {/* Green: Etanol muito vantajoso */}
            <stop offset="50%" stopColor="#3B82F6" />  {/* Blue / Limiar 70% */}
            <stop offset="75%" stopColor="#F59E0B" />  {/* Amber */}
            <stop offset="100%" stopColor="#EF4444" /> {/* Red: Gasolina impera */}
          </linearGradient>
        </defs>

        {/* Outer semicircle track */}
        <path
          d="M 15 80 A 65 65 0 0 1 145 80"
          fill="none"
          stroke="#1E293B"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Colored active gradient arc */}
        <path
          d="M 15 80 A 65 65 0 0 1 145 80"
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* 70% Threshold Marker Line */}
        <line 
          x1="80" 
          y1="16" 
          x2="80" 
          y2="28" 
          stroke="#FFFFFF" 
          strokeWidth="2.5" 
          strokeDasharray="2,2" 
        />

        {/* Needle indicator */}
        <g transform={`rotate(${angle} 80 80)`} className="needle-indicator">
          <line
            x1="80"
            y1="80"
            x2="80"
            y2="24"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="80" cy="80" r="6" fill="#FFFFFF" />
          <circle cx="80" cy="80" r="3" fill="#0F172A" />
        </g>
      </svg>

      {/* Threshold subtext */}
      <div className="absolute bottom-0 text-[10px] text-slate-400 font-mono">
        {(ratio * 100).toFixed(1)}%
      </div>
    </div>
  );
};
