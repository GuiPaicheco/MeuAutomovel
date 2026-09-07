import React from 'react';
import { Home, Fuel, Wrench, BookOpen, MoreHorizontal } from 'lucide-react';

export type TabType = 'inicio' | 'combustivel' | 'manutencoes' | 'manual' | 'mais';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  alertsCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ 
  activeTab, 
  onChangeTab,
  alertsCount = 0
}) => {
  const tabs = [
    { id: 'inicio' as TabType, label: 'Início', icon: Home },
    { id: 'combustivel' as TabType, label: 'Combustível', icon: Fuel },
    { id: 'manutencoes' as TabType, label: 'Manutenções', icon: Wrench },
    { id: 'manual' as TabType, label: 'Manual', icon: BookOpen },
    { id: 'mais' as TabType, label: 'Mais', icon: MoreHorizontal },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-bg-header,rgba(26,0,56,0.95))] backdrop-blur-md border-t border-[var(--color-border-card,#3C096C)] pb-[env(safe-area-inset-bottom,8px)] pt-2 px-2 shadow-lg shadow-purple-950/50">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 px-2 relative transition-all duration-150 ${
                isActive 
                  ? 'text-[var(--color-accent-light,#C77DFF)] font-semibold' 
                  : 'text-slate-400 hover:text-purple-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.8]'}`} />
                {tab.id === 'inicio' && alertsCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                )}
              </div>
              <span className={`text-[11px] mt-1 tracking-tight ${isActive ? 'text-[var(--color-accent-light,#C77DFF)] font-medium' : 'text-slate-400'}`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="w-4 h-0.5 bg-[var(--color-accent-light,#C77DFF)] rounded-full mt-0.5 shadow-[0_0_8px_rgba(199,125,255,0.9)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
