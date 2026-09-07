import React from 'react';
import { ArrowRight, Shield, Zap, Sparkles, Car, Bike } from 'lucide-react';
import { FiestaCarGraphic } from '../components/ui/FiestaCarGraphic';
import { MotorcycleGraphic } from '../components/ui/VehicleGraphic';

interface SplashViewProps {
  onStart: () => void;
}

export const SplashView: React.FC<SplashViewProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#070B11] text-white flex flex-col justify-between p-6 relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Brand */}
      <div className="pt-6 sm:pt-8 text-center z-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          <span>Meu</span>
          <span className="text-emerald-400 ml-2">Automóvel</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium tracking-wide">
          Seu veículo. Seu histórico. Seu cuidado.
        </p>
      </div>

      {/* Hero Visual: Car & Moto presentation */}
      <div className="my-auto py-4 z-10 flex flex-col items-center justify-center animate-in zoom-in-95 duration-800">
        <div className="w-full max-w-sm sm:max-w-md relative">
          <FiestaCarGraphic className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]" />
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
          <span className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 bg-slate-800/80 border border-slate-700/50 rounded-full text-slate-300">
            <Car className="w-3.5 h-3.5 text-blue-400" /> Carros
          </span>
          <span className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 bg-slate-800/80 border border-slate-700/50 rounded-full text-slate-300">
            <Bike className="w-3.5 h-3.5 text-teal-400" /> Motos
          </span>
          <span className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 bg-slate-800/80 border border-slate-700/50 rounded-full text-slate-300">
            <Shield className="w-3.5 h-3.5 text-emerald-400" /> 100% Offline
          </span>
          <span className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 bg-slate-800/80 border border-slate-700/50 rounded-full text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" /> Multi-Veículos
          </span>
        </div>
      </div>

      {/* CTA and mandatory credits */}
      <div className="pb-4 z-10 flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <button
          onClick={onStart}
          className="w-full max-w-sm py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-2xl shadow-[0_8px_25px_rgba(16,185,129,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
        >
          <span className="tracking-wide">Acessar Meu Automóvel</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="text-center">
          <p className="text-[11px] text-slate-400 font-medium">
            Desenvolvido por <span className="text-slate-200 font-semibold">Guilherme Paicheco Ferreira</span>
          </p>
        </div>
      </div>
    </div>
  );
};
