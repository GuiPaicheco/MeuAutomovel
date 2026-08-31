import React from 'react';
import { Bell, ArrowLeft, Plus } from 'lucide-react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  showNotification?: boolean;
  onNotificationClick?: () => void;
  rightAction?: {
    icon: 'plus' | 'settings' | 'share';
    onClick: () => void;
  };
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Meu Fiesta',
  subtitle,
  showBack = false,
  onBack,
  showNotification = false,
  onNotificationClick,
  rightAction
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#070B11]/90 backdrop-blur-md border-b border-[#162030] px-4 pt-[calc(env(safe-area-inset-top,8px)+6px)] pb-3 flex items-center justify-between">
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
            {title === 'Meu Fiesta' ? (
              <>
                <span>Meu</span>
                <span className="text-blue-400">Fiesta</span>
              </>
            ) : (
              title
            )}
          </h1>
          {subtitle && (
            <p className="text-xs text-slate-400 font-normal truncate max-w-[240px]">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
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
    </header>
  );
};
