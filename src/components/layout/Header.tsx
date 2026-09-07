import React from 'react';
import { Bell, ArrowLeft, Plus, Car, Bike, ChevronDown } from 'lucide-react';
import { Vehicle } from '../../domain/types';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  showNotification?: boolean;
  onNotificationClick?: () => void;
  activeVehicle?: Vehicle;
  onOpenGarage?: () => void;
  rightAction?: {
    icon: 'plus' | 'settings' | 'share';
    onClick: () => void;
  };
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Meu Automóvel',
  subtitle,
  showBack = false,
  onBack,
  showNotification = false,
  onNotificationClick,
  activeVehicle,
  onOpenGarage,
  rightAction
}) => {
  const isMoto = activeVehicle?.type === 'moto';
  const VehicleIcon = isMoto ? Bike : Car;

  return (
    <header className="sticky top-0 z-40 bg-[#070B11]/90 backdrop-blur-md border-b border-[#162030] px-4 pt-[calc(env(safe-area-inset-top,8px)+6px)] pb-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Left Section: Back / Title / Brand */}
        <div className="flex items-center space-x-3">
          {showBack && (
            <button
              onClick={onBack}
              className="p-1.5 -ml-1 text-slate-300 hover:text-white rounded-full active:bg-slate-800/60"
              aria-label="Voltar"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              {title === 'Meu Fiesta' || title === 'Meu Automóvel' ? (
                <>
                  <span>Meu</span>
                  <span className="text-emerald-400">Automóvel</span>
                </>
              ) : (
                title
              )}
            </h1>
            {subtitle && (
              <p className="text-xs text-slate-400 font-normal truncate max-w-[200px] sm:max-w-md">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right Section: Active Vehicle Switcher Badge & Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {activeVehicle && onOpenGarage && (
            <button
              onClick={onOpenGarage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#101726] hover:bg-[#162033] border border-[#1E293B] hover:border-emerald-500/40 rounded-xl transition-all text-xs active:scale-95 group shadow-sm"
              title="Trocar ou gerenciar veículos na garagem"
            >
              <div className={`p-1 rounded-md ${
                isMoto 
                  ? 'bg-teal-500/20 text-teal-400' 
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                <VehicleIcon className="w-3.5 h-3.5" />
              </div>
              
              <div className="text-left hidden xs:block">
                <span className="font-semibold text-white truncate max-w-[100px] sm:max-w-[140px] block leading-tight">
                  {activeVehicle.nickname || activeVehicle.model}
                </span>
                {activeVehicle.plate && (
                  <span className="text-[10px] text-slate-400 font-mono block leading-none">
                    {activeVehicle.plate}
                  </span>
                )}
              </div>

              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
            </button>
          )}

          {rightAction && rightAction.icon === 'plus' && (
            <button
              onClick={rightAction.onClick}
              className="p-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded-full border border-emerald-500/30 active:scale-95 transition-all"
              aria-label="Adicionar"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}

          {showNotification && (
            <button
              onClick={onNotificationClick}
              className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-slate-800/50 relative active:scale-95 transition-all"
              aria-label="Notificações"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-400 rounded-full" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
