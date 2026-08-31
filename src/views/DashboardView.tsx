import React, { useState } from 'react';
import { 
  Vehicle, 
  MaintenanceItem, 
  TireRecord, 
  FuelPrice, 
  Refuel, 
  AppSettings 
} from '../domain/types';
import { Header } from '../components/layout/Header';
import { FiestaCarGraphic } from '../components/ui/FiestaCarGraphic';
import { ProgressBar } from '../components/ui/ProgressBar';
import { evaluateVehicleHealth, HealthCardItem } from '../domain/healthEngine';
import { calculateFuelRecommendation } from '../domain/fuelCalculator';
import { Modal } from '../components/ui/Modal';
import { 
  Cpu, 
  Droplet, 
  Thermometer, 
  Disc, 
  CircleDot, 
  Zap, 
  Gauge, 
  Sun, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  Fuel, 
  Sparkles,
  Info,
  Calendar
} from 'lucide-react';

interface DashboardViewProps {
  vehicle: Vehicle;
  maintenanceItems: MaintenanceItem[];
  tires: TireRecord[];
  fuelPrices: FuelPrice[];
  refuels: Refuel[];
  settings: AppSettings;
  onNavigateTab: (tab: 'combustivel' | 'manutencoes' | 'manual' | 'mais') => void;
  onSelectMaintenance?: (item: MaintenanceItem) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  vehicle,
  maintenanceItems,
  tires,
  fuelPrices,
  refuels,
  settings,
  onNavigateTab,
  onSelectMaintenance
}) => {
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);

  const healthItems = evaluateVehicleHealth(maintenanceItems, tires);
  const nextMaintenance = maintenanceItems.find(m => m.id === 'maint-oil') || maintenanceItems[0];
  const fuelRec = calculateFuelRecommendation(fuelPrices, settings, refuels);

  const getHealthIcon = (id: string) => {
    switch (id) {
      case 'motor': return Cpu;
      case 'oleo': return Droplet;
      case 'arrefecimento': return Thermometer;
      case 'freios': return Disc;
      case 'pneus': return CircleDot;
      case 'bateria': return Zap;
      case 'transmissao': return Gauge;
      case 'iluminacao': return Sun;
      default: return CheckCircle2;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'OK': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'ATENÇÃO': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'URGENTE': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      default: return 'text-slate-400 bg-slate-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none">
      {/* Header */}
      <Header 
        title="Meu Fiesta" 
        showNotification={true}
        onNotificationClick={() => setShowAlertsModal(true)}
      />

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* Vehicle Main Card */}
        <div 
          onClick={() => onNavigateTab('mais')}
          className="fiesta-card p-4 relative overflow-hidden cursor-pointer hover:border-slate-600/60 transition-all active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {vehicle.brand} {vehicle.model} {vehicle.version} {vehicle.engine}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {vehicle.year} • {vehicle.transmission === 'automatica' ? 'Automático' : 'Manual'} • {vehicle.doors} portas
              </p>
            </div>
            {/* Small Car Thumbnail */}
            <div className="w-24 h-12 flex-shrink-0">
              <FiestaCarGraphic className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* 4 Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Card 1: Km Atual */}
          <div className="fiesta-card p-3.5 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">Quilometragem atual</span>
            <div className="mt-1">
              <span className="text-lg font-bold text-white tracking-tight">
                {vehicle.current_km.toLocaleString('pt-BR')}
              </span>
              <span className="text-xs text-slate-400 ml-1 font-normal">km</span>
            </div>
          </div>

          {/* Card 2: Combustível & Autonomia */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 flex flex-col justify-between cursor-pointer hover:border-emerald-500/40 transition-colors"
          >
            <span className="text-[11px] text-slate-400 font-medium">Combustível</span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-emerald-400 tracking-tight">
                {vehicle.fuel_level_percent}%
              </span>
              <span className="text-[11px] text-slate-400">
                Autonomia aprox. <span className="text-slate-200 font-semibold">{vehicle.estimated_range_km} km</span>
              </span>
            </div>
          </div>

          {/* Card 3: Consumo Médio */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-colors"
          >
            <span className="text-[11px] text-slate-400 font-medium">Consumo médio</span>
            <div className="mt-1">
              <span className="text-lg font-bold text-white tracking-tight">10,3</span>
              <span className="text-xs text-slate-400 ml-1">km/L</span>
            </div>
          </div>

          {/* Card 4: Custo Médio */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-colors"
          >
            <span className="text-[11px] text-slate-400 font-medium">Custo médio</span>
            <div className="mt-1">
              <span className="text-lg font-bold text-white tracking-tight">R$ 0,58</span>
              <span className="text-xs text-slate-400 ml-1">/km</span>
            </div>
          </div>
        </div>

        {/* Próxima Manutenção Card */}
        {nextMaintenance && (
          <div 
            onClick={() => {
              if (onSelectMaintenance) onSelectMaintenance(nextMaintenance);
              onNavigateTab('manutencoes');
            }}
            className="fiesta-card p-4 cursor-pointer hover:border-amber-500/40 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold text-slate-300">Próxima manutenção</span>
              <span className="text-amber-400 font-mono font-medium">{nextMaintenance.progress_percent}%</span>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 flex-shrink-0">
                <Droplet className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white truncate">
                  {nextMaintenance.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Em 1.440 km ou 3 meses
                </p>

                <div className="mt-2.5">
                  <ProgressBar 
                    percentage={nextMaintenance.progress_percent} 
                    color="amber" 
                    height="sm" 
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Saúde do meu Fiesta Section (2x4 Grid) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-white tracking-tight">
              Saúde do meu Fiesta
            </h3>
            <button 
              onClick={() => setShowHealthModal(true)}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-0.5"
            >
              Ver todos <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {healthItems.map((item) => {
              const Icon = getHealthIcon(item.id);
              const badgeClass = getStatusBadgeClass(item.status);

              return (
                <div 
                  key={item.id}
                  onClick={() => setShowHealthModal(true)}
                  className="fiesta-card p-2.5 flex flex-col items-center justify-center text-center cursor-pointer hover:border-slate-600 transition-all active:scale-95"
                >
                  <Icon className="w-5 h-5 text-slate-300 mb-1.5" />
                  <span className="text-[11px] font-medium text-slate-200 truncate w-full">
                    {item.name}
                  </span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md mt-1 border ${badgeClass}`}>
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recomendações Inteligentes: "Hoje" */}
        <div className="fiesta-card p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <span>Hoje no seu Fiesta</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-2.5 rounded-lg border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
              <p className="text-slate-300">
                <strong className="text-white">Troca de óleo:</strong> Faltam 1.440 km ou 3 meses para a revisão.
              </p>
            </div>

            <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-2.5 rounded-lg border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
              <p className="text-slate-300">
                <strong className="text-white">Combustível:</strong> {fuelRec.recommended_title} é a melhor escolha hoje ({fuelRec.best_cost_per_km.toFixed(2)} R$/km).
              </p>
            </div>

            <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-2.5 rounded-lg border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
              <p className="text-slate-300">
                <strong className="text-white">Pneus:</strong> Calibre 31 PSI dianteiros e 26 PSI traseiros (a frio).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Health Details Modal */}
      <Modal
        isOpen={showHealthModal}
        onClose={() => setShowHealthModal(false)}
        title="Saúde do meu Fiesta"
        subtitle="Diagnóstico em tempo real dos 8 subsistemas do veículo"
      >
        <div className="space-y-3">
          {healthItems.map((item) => {
            const Icon = getHealthIcon(item.id);
            const badgeClass = getStatusBadgeClass(item.status);

            return (
              <div key={item.id} className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-800/80 rounded-lg text-slate-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-xs text-slate-400">{item.details}</p>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded border ${badgeClass}`}>
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      </Modal>

      {/* Alerts Modal */}
      <Modal
        isOpen={showAlertsModal}
        onClose={() => setShowAlertsModal(false)}
        title="Alertas & Avisos"
        subtitle="Notificações calculadas localmente pelo Meu Fiesta"
      >
        <div className="space-y-2.5">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-300">Revisão de Óleo Próxima</h4>
              <p className="text-xs text-slate-300 mt-0.5">Faltam 1.440 km para atingir 84.000 km.</p>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-start gap-3">
            <CircleDot className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-blue-300">Calibragem dos Pneus</h4>
              <p className="text-xs text-slate-300 mt-0.5">Última aferição há 12 dias. Pressão recomendada: 31 PSI dianteiros / 26 PSI traseiros.</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
