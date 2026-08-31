import React from 'react';

interface FiestaCarGraphicProps {
  className?: string;
  variant?: 'hero' | 'thumb' | 'side';
}

export const FiestaCarGraphic: React.FC<FiestaCarGraphicProps> = ({ 
  className = 'w-full h-auto',
  variant = 'hero' 
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/10 via-transparent to-transparent blur-xl pointer-events-none" />
      
      <svg 
        viewBox="0 0 500 240" 
        className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bodyBlack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E2430" />
            <stop offset="35%" stopColor="#10151E" />
            <stop offset="70%" stopColor="#0B0E14" />
            <stop offset="100%" stopColor="#05070A" />
          </linearGradient>

          <linearGradient id="roofGloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3A4659" />
            <stop offset="50%" stopColor="#151C28" />
            <stop offset="100%" stopColor="#0B0F17" />
          </linearGradient>

          <linearGradient id="glassTint" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#253549" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#121D2C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#090E17" />
          </linearGradient>

          <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#93C5FD" />
            <stop offset="80%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="chromeGrille" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="30%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="wheelRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="40%" stopColor="#475569" />
            <stop offset="70%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <radialGradient id="shadowGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="250" cy="215" rx="220" ry="18" fill="url(#shadowGlow)" />

        {/* Fiesta Hatchback Car Body 3/4 Front-Side View */}
        
        {/* Main Body Shell */}
        <path 
          d="M 50 170 
             C 45 155, 55 130, 80 115 
             C 120 95, 175 75, 235 62 
             C 275 52, 335 55, 380 72 
             C 420 88, 445 110, 460 135 
             C 470 152, 465 175, 450 185 
             C 430 195, 395 198, 360 198 
             C 345 198, 330 175, 300 175 
             C 270 175, 255 198, 195 198 
             C 180 198, 165 175, 135 175 
             C 105 175, 90 198, 55 198 
             Z" 
          fill="url(#bodyBlack)" 
          stroke="#2D3748" 
          strokeWidth="1.5"
        />

        {/* Roof & Pillars Gloss Highlight */}
        <path 
          d="M 120 110 
             C 160 85, 220 65, 265 58 
             C 310 52, 350 56, 375 72 
             L 365 105 
             C 320 95, 250 92, 170 102 
             Z" 
          fill="url(#roofGloss)" 
          opacity="0.8"
        />

        {/* Windows & Greenhouses (5-door layout) */}
        {/* Front Windshield */}
        <path 
          d="M 125 108 
             C 165 88, 220 72, 260 65 
             L 255 102 
             C 210 105, 160 112, 130 120 
             Z" 
          fill="url(#glassTint)" 
          stroke="#1E293B" 
          strokeWidth="1"
        />
        {/* Front Door Window */}
        <path 
          d="M 265 67 
             C 300 60, 335 64, 355 75 
             L 348 104 
             L 262 103 
             Z" 
          fill="url(#glassTint)" 
          stroke="#1E293B" 
          strokeWidth="1"
        />
        {/* Rear Door Window & C-Pillar */}
        <path 
          d="M 360 77 
             C 375 85, 388 95, 395 106 
             L 353 105 
             Z" 
          fill="url(#glassTint)" 
          stroke="#1E293B" 
          strokeWidth="1"
        />

        {/* Distinctive Kinetic 2.0 Ford Aston-style Hexagonal Grille */}
        <polygon 
          points="62,138 95,134 110,158 92,175 60,170" 
          fill="#0B0F17" 
          stroke="url(#chromeGrille)" 
          strokeWidth="2.5"
        />
        {/* Grille Horizontal Chrome slats */}
        <line x1="68" y1="144" x2="98" y2="142" stroke="url(#chromeGrille)" strokeWidth="1.5" />
        <line x1="66" y1="151" x2="103" y2="148" stroke="url(#chromeGrille)" strokeWidth="1.5" />
        <line x1="65" y1="158" x2="104" y2="156" stroke="url(#chromeGrille)" strokeWidth="1.5" />
        <line x1="68" y1="165" x2="96" y2="164" stroke="url(#chromeGrille)" strokeWidth="1.5" />

        {/* Ford Blue Oval Emblem on Hood */}
        <ellipse cx="88" cy="128" rx="8" ry="4.5" fill="#1E40AF" stroke="#E2E8F0" strokeWidth="1" />

        {/* Sleek Swept-back Elongated Headlights (Fiesta Signature) */}
        <path 
          d="M 72 124 
             C 90 120, 125 115, 148 118 
             C 135 128, 105 136, 80 137 
             Z" 
          fill="url(#headlightBeam)" 
          stroke="#E2E8F0" 
          strokeWidth="1.5"
        />
        {/* Projector Lens Inner Glint */}
        <circle cx="92" cy="128" r="4.5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="92" cy="128" r="7" stroke="#60A5FA" strokeWidth="1" fill="none" opacity="0.8" />

        {/* Right Headlight sliver (3/4 perspective) */}
        <path 
          d="M 52 142 C 55 138, 62 135, 68 135 L 64 146 Z" 
          fill="url(#headlightBeam)" 
          opacity="0.85" 
        />

        {/* Side Body Crease Lines (Kinetic Design) */}
        <path 
          d="M 148 122 C 220 130, 320 126, 435 140" 
          stroke="#334155" 
          strokeWidth="1.8" 
          fill="none" 
        />
        <path 
          d="M 140 162 C 220 165, 300 163, 370 168" 
          stroke="#1E293B" 
          strokeWidth="1.2" 
          fill="none" 
        />

        {/* Door Handles (5-Door) */}
        <rect x="275" y="124" width="14" height="3" rx="1.5" fill="#475569" stroke="#1E293B" strokeWidth="0.8" />
        <rect x="350" y="125" width="13" height="3" rx="1.5" fill="#475569" stroke="#1E293B" strokeWidth="0.8" />

        {/* Front Wheel & Alloy Rim */}
        <g>
          {/* Tire */}
          <circle cx="118" cy="180" r="28" fill="#0A0D12" stroke="#1E293B" strokeWidth="3" />
          <circle cx="118" cy="180" r="21" fill="#141B26" />
          {/* 16" Alloy 10-Spoke Design */}
          <circle cx="118" cy="180" r="18" fill="url(#wheelRim)" />
          <circle cx="118" cy="180" r="5" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          {/* Spokes */}
          <line x1="118" y1="162" x2="118" y2="198" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="100" y1="180" x2="136" y2="180" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="105" y1="167" x2="131" y2="193" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="105" y1="193" x2="131" y2="167" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Brake Caliper */}
          <rect x="124" y="172" width="6" height="14" rx="2" fill="#E2E8F0" opacity="0.9" />
        </g>

        {/* Rear Wheel & Alloy Rim */}
        <g>
          {/* Tire */}
          <circle cx="380" cy="180" r="28" fill="#0A0D12" stroke="#1E293B" strokeWidth="3" />
          <circle cx="380" cy="180" r="21" fill="#141B26" />
          {/* Alloy Rim */}
          <circle cx="380" cy="180" r="18" fill="url(#wheelRim)" />
          <circle cx="380" cy="180" r="5" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          {/* Spokes */}
          <line x1="380" y1="162" x2="380" y2="198" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="362" y1="180" x2="398" y2="180" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="367" y1="167" x2="393" y2="193" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="367" y1="193" x2="393" y2="167" stroke="#94A3B8" strokeWidth="1.5" />
        </g>

        {/* Rear Tail Light Wrap-around sliver */}
        <path 
          d="M 445 136 C 452 142, 458 148, 452 158 L 440 152 Z" 
          fill="#DC2626" 
          stroke="#EF4444" 
          strokeWidth="1" 
        />

        {/* Front Lower Fog Lamp & Bezel */}
        <ellipse cx="75" cy="178" rx="4.5" ry="3.5" fill="#3B82F6" stroke="#64748B" strokeWidth="1" />

        {/* Mirror with LED turn signal indicator */}
        <path 
          d="M 230 115 C 235 110, 246 112, 248 118 L 232 120 Z" 
          fill="#111827" 
          stroke="#475569" 
          strokeWidth="1" 
        />
        <line x1="234" y1="117" x2="244" y2="116" stroke="#F59E0B" strokeWidth="1" />
      </svg>
    </div>
  );
};
