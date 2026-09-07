import React from 'react';
import { Vehicle } from '../../domain/types';
import { FiestaCarGraphic } from './FiestaCarGraphic';

interface VehicleGraphicProps {
  vehicle?: Vehicle;
  type?: 'carro' | 'moto' | 'outro';
  className?: string;
  variant?: 'hero' | 'thumb' | 'side';
}

export const MotorcycleGraphic: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto'
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-teal-500/10 via-transparent to-transparent blur-xl pointer-events-none" />

      <svg
        viewBox="0 0 500 260"
        className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="motoDarkBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="40%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="motoAccentTeal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="50%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>

          <linearGradient id="motoMetal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          <linearGradient id="motoExhaust" x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="40%" stopColor="#64748B" />
            <stop offset="80%" stopColor="#F59E0B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
          </linearGradient>

          <radialGradient id="motoShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="250" cy="235" rx="210" ry="16" fill="url(#motoShadow)" />

        {/* Rear Wheel (Left) */}
        <g id="rear-wheel">
          <circle cx="120" cy="180" r="55" fill="#0A0E17" stroke="#1E293B" strokeWidth="12" />
          <circle cx="120" cy="180" r="48" stroke="#334155" strokeWidth="2" fill="none" strokeDasharray="4 4" />
          <circle cx="120" cy="180" r="28" fill="url(#motoMetal)" stroke="#64748B" strokeWidth="2" />
          {/* Rim spokes */}
          <line x1="120" y1="135" x2="120" y2="225" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="75" y1="180" x2="165" y2="180" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="88" y1="148" x2="152" y2="212" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="88" y1="212" x2="152" y2="148" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Brake disc */}
          <circle cx="120" cy="180" r="18" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="120" cy="180" r="8" fill="#0F172A" />
        </g>

        {/* Front Wheel (Right) */}
        <g id="front-wheel">
          <circle cx="380" cy="180" r="55" fill="#0A0E17" stroke="#1E293B" strokeWidth="12" />
          <circle cx="380" cy="180" r="48" stroke="#334155" strokeWidth="2" fill="none" strokeDasharray="4 4" />
          <circle cx="380" cy="180" r="28" fill="url(#motoMetal)" stroke="#64748B" strokeWidth="2" />
          {/* Rim spokes */}
          <line x1="380" y1="135" x2="380" y2="225" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="335" y1="180" x2="425" y2="180" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="348" y1="148" x2="412" y2="212" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="348" y1="212" x2="412" y2="148" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Brake disc with gold caliper */}
          <circle cx="380" cy="180" r="22" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="390" y="160" width="12" height="20" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
          <circle cx="380" cy="180" r="8" fill="#0F172A" />
        </g>

        {/* Swingarm / Balança Traseira */}
        <polygon points="120,180 230,175 230,165 130,165" fill="url(#motoMetal)" stroke="#475569" strokeWidth="1" />
        <line x1="120" y1="180" x2="220" y2="140" stroke="#10B981" strokeWidth="3" /> {/* Rear Shock Absorber */}

        {/* Exhaust System / Escapamento Esportivo */}
        <path
          d="M 210 185 C 240 195, 270 195, 290 190 L 190 195 L 140 165 L 130 172 Z"
          fill="url(#motoExhaust)"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <rect x="135" y="155" width="80" height="18" rx="5" transform="rotate(-15 135 155)" fill="url(#motoMetal)" stroke="#64748B" strokeWidth="1" />
        <ellipse cx="140" cy="175" rx="5" ry="9" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1" />

        {/* Engine Block / Bloco do Motor e Aletas */}
        <rect x="200" y="145" width="80" height="50" rx="8" fill="url(#motoDarkBody)" stroke="#334155" strokeWidth="1.5" />
        <line x1="205" y1="155" x2="275" y2="155" stroke="#475569" strokeWidth="2" />
        <line x1="205" y1="165" x2="275" y2="165" stroke="#475569" strokeWidth="2" />
        <line x1="205" y1="175" x2="275" y2="175" stroke="#475569" strokeWidth="2" />
        <line x1="205" y1="185" x2="275" y2="185" stroke="#475569" strokeWidth="2" />
        <circle cx="230" cy="170" r="14" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />

        {/* Trellis Frame / Chassi Tubular */}
        <path
          d="M 180 130 L 250 145 L 320 100 L 270 95 Z"
          fill="none"
          stroke="#0D9488"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <line x1="250" y1="145" x2="270" y2="95" stroke="#0D9488" strokeWidth="2.5" />
        <line x1="180" y1="130" x2="230" y2="175" stroke="#0D9488" strokeWidth="2.5" />

        {/* Fuel Tank / Tanque de Combustível */}
        <path
          d="M 230 115 
             C 240 85, 280 80, 320 95 
             C 335 102, 330 120, 310 130 
             C 280 140, 240 135, 230 115 Z"
          fill="url(#motoAccentTeal)"
          stroke="#2DD4BF"
          strokeWidth="2"
        />
        {/* Tank Knee Pad / Proteção de Tanque */}
        <path
          d="M 255 105 C 270 98, 290 102, 295 115 C 285 125, 265 122, 255 105 Z"
          fill="#0F172A"
          opacity="0.85"
        />

        {/* Seat / Banco Bi-Partido */}
        <path
          d="M 140 120 
             C 170 122, 190 135, 235 130 
             C 230 120, 210 110, 180 110 
             L 140 120 Z"
          fill="#0B0F17"
          stroke="#334155"
          strokeWidth="1.5"
        />
        <path
          d="M 130 115 C 150 110, 170 110, 180 110 L 140 100 Z"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth="1"
        />

        {/* Front Inverted Forks / Bengalas de Suspensão */}
        <line x1="330" y1="80" x2="380" y2="180" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        <line x1="340" y1="80" x2="390" y2="180" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />

        {/* Handlebars / Guidão e Retrovisores */}
        <path d="M 320 70 L 335 80 L 350 75" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="315" cy="65" r="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" /> {/* Mirror */}
        <line x1="320" y1="70" x2="315" y2="65" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Headlight Fairing / Carenagem do Farol LED */}
        <polygon points="340,85 365,95 360,115 335,105" fill="url(#motoAccentTeal)" stroke="#2DD4BF" strokeWidth="1.5" />
        <polygon points="355,95 375,102 368,112 352,106" fill="#67E8F9" opacity="0.9" />
        
        {/* Tail / Rabeta Esportiva */}
        <polygon points="120,115 150,118 140,100 110,95" fill="url(#motoAccentTeal)" stroke="#2DD4BF" strokeWidth="1.5" />
        <rect x="105" y="93" width="6" height="5" rx="1" fill="#EF4444" /> {/* Tail light */}
      </svg>
    </div>
  );
};

export const VehicleGraphic: React.FC<VehicleGraphicProps> = ({
  vehicle,
  type,
  className = 'w-full h-auto',
  variant = 'hero'
}) => {
  const vehicleType = type || vehicle?.type || 'carro';

  if (vehicle?.photo_url) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-xl ${className}`}>
        <img 
          src={vehicle.photo_url} 
          alt={vehicle.nickname || vehicle.model} 
          className="w-full h-full object-cover rounded-xl border border-slate-700/50"
        />
      </div>
    );
  }

  if (vehicleType === 'moto') {
    return <MotorcycleGraphic className={className} />;
  }

  return <FiestaCarGraphic className={className} variant={variant} />;
};
