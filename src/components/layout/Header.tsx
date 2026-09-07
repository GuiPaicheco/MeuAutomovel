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
    <header className="sticky top-0 z-40 bg-[var(--color-bg-header,rgba(26,0,56,0.92))] backdrop-blur-md border-b border-[var(--color-border-card,#3C096C)] px-4 pt-[calc(env(safe-area-inset-top,8px)+6px)] pb-3 shadow-md shadow-purple-950/30">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Left Section: Back / Title / Brand */}
        <div className="flex items-center space-x-3">
          {showBack && (
            <button
              onClick={onBack}
              className="p-1.5 -ml-1 text-slate-300 hover:text-white rounded-full active:bg-white/10"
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
                  <span className="text-[var(--color-accent-light,#C77DFF)]">Automóvel</span>
                </>
              ) : (
                title
              )}
            </h1>
            {subtitle && (
              <p className="text-xs text-slate-300/80 font-normal truncate max-w-[200px] sm:max-w-md">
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
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[var(--color-bg-card,#240046)] hover:bg-[var(--color-bg-card-hover,#2F0558)] border border-[var(--color-border-card,#3C096C)] hover:border-purple-400 rounded-xl transition-all text-xs active:scale-95 group shadow-sm"
              title="Trocar ou gerenciar veículos na garagem"
            >
              <div className={`p-1 rounded-md ${
                isMoto 
                  ? 'bg-teal-500/20 text-teal-400' 
                  : 'bg-purple-500/20 text-purple-300'
              }`}>
                <VehicleIcon className="w-3.5 h-3.5" />
              </div>
              
              <div className="text-left hidden xs:block">
                <span className="font-semibold text-white truncate max-w-[100px] sm:max-w-[140px] block leading-tight">
                  {activeVehicle.nickname || activeVehicle.model}
                </span>
                {activeVehicle.plate && (
                  <span className="text-[10px] text-purple-300/80 font-mono block leading-none">
                    {activeVehicle.plate}
                  </span>
                )}
              </div>

              <ChevronDown className="w-3.5 h-3.5 text-purple-300 group-hover:text-purple-200 transition-colors" />
            </button>
          )}

          {rightAction && rightAction.icon === 'plus' && (
            <button
              onClick={rightAction.onClick}
              className="p-2 bg-purple-600/30 text-purple-300 hover:bg-purple-600/50 rounded-full border border-purple-500/40 active:scale-95 transition-all shadow-sm"
              aria-label="Adicionar"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}

          {showNotification && (
            <button
              onClick={onNotificationClick}
              className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-white/10 relative active:scale-95 transition-all"
              aria-label="Notificações"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_8px_#C77DFF]" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
