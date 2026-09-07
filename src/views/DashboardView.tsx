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
import { VehicleGraphic } from '../components/ui/VehicleGraphic';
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
  Car,
  Bike,
  Plus,
  Compass,
  ArrowUpRight,
  ShieldCheck,
  RotateCw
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
  onOpenGarage?: () => void;
  onOpenAddVehicle?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  vehicle,
  maintenanceItems,
  tires,
  fuelPrices,
  refuels,
  settings,
  onNavigateTab,
  onSelectMaintenance,
  onOpenGarage,
  onOpenAddVehicle
}) => {
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);

  const isMoto = vehicle.type === 'moto';
  const healthItems = evaluateVehicleHealth(maintenanceItems, tires);
  const nextMaintenance = maintenanceItems.find(m => m.status === 'atrasada' || m.status === 'atencao' || m.status === 'proxima') || maintenanceItems[0];
  const fuelRec = calculateFuelRecommendation(fuelPrices, settings, refuels);

  // Calculate average consumption and cost from refuels
  const validRefuelsWithKmL = refuels.filter(r => r.km_per_liter && r.km_per_liter > 0);
  const avgKmL = validRefuelsWithKmL.length > 0
    ? (validRefuelsWithKmL.reduce((s, r) => s + (r.km_per_liter || 0), 0) / validRefuelsWithKmL.length).toFixed(1)
    : (isMoto ? '32.5' : '10.3');

  const validRefuelsWithCost = refuels.filter(r => r.cost_per_km && r.cost_per_km > 0);
  const avgCostKm = validRefuelsWithCost.length > 0
    ? (validRefuelsWithCost.reduce((s, r) => s + (r.cost_per_km || 0), 0) / validRefuelsWithCost.length).toFixed(2)
    : (isMoto ? '0.19' : '0.58');

  const getHealthIcon = (id: string) => {
    switch (id) {
      case 'motor': return Cpu;
      case 'oleo': return Droplet;
      case 'arrefecimento': return Thermometer;
      case 'freios': return Disc;
      case 'pneus': return CircleDot;
      case 'bateria': return Zap;
      case 'transmissao': return isMoto ? Compass : Gauge;
      case 'iluminacao': return Sun;
      case 'relacao': return Compass;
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
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-28 select-none">
      {/* Responsive Header with Garage Switcher */}
      <Header 
        title="Meu Automóvel" 
        subtitle="Painel de controle e telemetria"
        showNotification={true}
        onNotificationClick={() => setShowAlertsModal(true)}
        activeVehicle={vehicle}
        onOpenGarage={onOpenGarage}
      />

      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Main Vehicle Hero Card (Responsive Flex / Grid) */}
        <div className="fiesta-card p-4 sm:p-5 relative overflow-hidden bg-gradient-to-br from-[#101726] via-[#0D131F] to-[#070B11] border border-[#1C263A] hover:border-slate-600/70 transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Vehicle Info */}
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  isMoto ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                }`}>
                  {isMoto ? '🏍️ Motocicleta' : '🚗 Automóvel'}
                </span>
                {vehicle.plate && (
                  <span className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/60 font-mono text-[10px] text-slate-300 font-semibold">
                    {vehicle.plate}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  {vehicle.nickname || `${vehicle.brand} ${vehicle.model}`}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">
                  {vehicle.brand} {vehicle.model} {vehicle.version ? `• ${vehicle.version}` : ''} {vehicle.engine ? `(${vehicle.engine})` : ''} • {vehicle.year}
                </p>
              </div>

              {/* Quick Garage Actions */}
              <div className="flex items-center gap-2 pt-1">
                {onOpenGarage && (
                  <button
                    onClick={onOpenGarage}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1.5 rounded-lg border border-emerald-500/20 transition-all active:scale-95"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Trocar Veículo / Garagem</span>
                  </button>
                )}
                <button
                  onClick={() => onNavigateTab('mais')}
                  className="text-xs text-slate-400 hover:text-slate-200 font-medium px-2 py-1.5 rounded-lg hover:bg-slate-800/50 transition-colors"
                >
                  Ver Perfil Completo
                </button>
              </div>
            </div>

            {/* Vehicle Vector Graphic */}
            <div className="w-full sm:w-60 md:w-72 h-24 sm:h-28 flex-shrink-0 flex items-center justify-center">
              <VehicleGraphic vehicle={vehicle} className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* 4 Metric Cards Grid (2 cols mobile, 4 cols tablet/desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {/* Card 1: Km Atual */}
          <div className="fiesta-card p-3.5 sm:p-4 flex flex-col justify-between">
            <span className="text-[11px] text-slate-400 font-medium">Quilometragem</span>
            <div className="mt-1">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {vehicle.current_km.toLocaleString('pt-BR')}
              </span>
              <span className="text-xs text-slate-400 ml-1 font-normal">km</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1 truncate">
              Odômetro ativo
            </div>
          </div>

          {/* Card 2: Combustível & Autonomia */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer hover:border-emerald-500/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">Combustível</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg sm:text-xl font-bold text-emerald-400 tracking-tight">
                {vehicle.fuel_level_percent}%
              </span>
              <span className="text-[11px] text-slate-400">
                Aprox. <span className="text-slate-200 font-semibold">{vehicle.estimated_range_km} km</span>
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
              <div 
                className="bg-emerald-400 h-full rounded-full transition-all" 
                style={{ width: `${Math.min(100, Math.max(5, vehicle.fuel_level_percent))}%` }} 
              />
            </div>
          </div>

          {/* Card 3: Consumo Médio */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">Consumo Médio</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400 transition-colors" />
            </div>
            <div className="mt-1">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">{avgKmL}</span>
              <span className="text-xs text-slate-400 ml-1">km/L</span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1 truncate">
              Média ponderada
            </div>
          </div>

          {/* Card 4: Custo Médio */}
          <div 
            onClick={() => onNavigateTab('combustivel')}
            className="fiesta-card p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer hover:border-amber-500/40 transition-colors group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">Custo Estimado</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 transition-colors" />
            </div>
            <div className="mt-1">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">R$ {avgCostKm}</span>
              <span className="text-xs text-slate-400 ml-1">/km</span>
            </div>
            <div className="text-[10px] text-emerald-400/90 mt-1 truncate font-medium">
              {fuelRec.recommended_fuel.toUpperCase()} compensa
            </div>
          </div>
        </div>

        {/* Main 2-Column Responsive Layout for Tablet & Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          {/* Left Column (7 cols on large) */}
          <div className="lg:col-span-7 space-y-4 md:space-y-6">
            {/* Próxima Manutenção Card */}
            {nextMaintenance && (
              <div 
                onClick={() => {
                  if (onSelectMaintenance) onSelectMaintenance(nextMaintenance);
                  onNavigateTab('manutencoes');
                }}
                className="fiesta-card p-4 sm:p-5 cursor-pointer hover:border-amber-500/40 transition-all active:scale-[0.99] group"
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2.5">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    Próxima manutenção recomendada
                  </span>
                  <span className="text-amber-400 font-mono font-bold bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                    {nextMaintenance.progress_percent}%
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 flex-shrink-0">
                    <Droplet className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white truncate group-hover:text-amber-300 transition-colors">
                      {nextMaintenance.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {nextMaintenance.description || `A cada ${nextMaintenance.interval_km.toLocaleString('pt-BR')} km`}
                    </p>

                    <div className="mt-3">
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

            {/* Saúde dos Subsistemas Section (Responsive 4-column Grid) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Saúde de {vehicle.nickname || vehicle.model}</span>
                </h3>
                <button 
                  onClick={() => setShowHealthModal(true)}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-0.5"
                >
                  Ver diagnóstico <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {healthItems.map((item) => {
                  const Icon = getHealthIcon(item.id);
                  const badgeClass = getStatusBadgeClass(item.status);

                  return (
                    <div 
                      key={item.id}
                      onClick={() => setShowHealthModal(true)}
                      className="fiesta-card p-2.5 sm:p-3 flex flex-col items-center justify-center text-center cursor-pointer hover:border-slate-600 transition-all active:scale-95"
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
          </div>

          {/* Right Column (5 cols on large): Recomendações e Ações */}
          <div className="lg:col-span-5 space-y-4 md:space-y-6">
            {/* Recomendações Inteligentes: "Hoje no seu Veículo" */}
            <div className="fiesta-card p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Hoje no seu {isMoto ? 'veículo (Moto)' : 'veículo'}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  {new Date().toLocaleDateString('pt-BR')}
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-3 rounded-xl border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1 flex-shrink-0" />
                  <div className="text-slate-300">
                    <strong className="text-white block font-semibold">Combustível Recomendado:</strong>
                    {fuelRec.recommended_title} é a melhor escolha ({fuelRec.best_cost_per_km.toFixed(2)} R$/km).
                  </div>
                </div>

                {isMoto ? (
                  <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-3 rounded-xl border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-teal-400 mt-1 flex-shrink-0" />
                    <div className="text-slate-300">
                      <strong className="text-white block font-semibold">Corrente & Relação:</strong>
                      Inspecione a folga da corrente (20-30mm) e lubrifique a cada 500 km.
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-3 rounded-xl border border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-blue-400 mt-1 flex-shrink-0" />
                    <div className="text-slate-300">
                      <strong className="text-white block font-semibold">Calibragem dos Pneus:</strong>
                      Calibre 31 PSI dianteiros e 26 PSI traseiros a frio.
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2.5 text-xs bg-[#090E17] p-3 rounded-xl border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-amber-400 mt-1 flex-shrink-0" />
                  <div className="text-slate-300">
                    <strong className="text-white block font-semibold">Revisão Periódica:</strong>
                    {nextMaintenance?.name || 'Revisão geral em dia'}.
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Navigation Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => onNavigateTab('combustivel')}
                className="p-3 bg-[#0E1524] hover:bg-[#151F33] border border-[#1E293B] rounded-xl text-left transition-all group"
              >
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit mb-2 group-hover:scale-110 transition-transform">
                  <Fuel className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white">Abastecer</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Postos e preços</p>
              </button>

              <button
                onClick={() => onNavigateTab('manutencoes')}
                className="p-3 bg-[#0E1524] hover:bg-[#151F33] border border-[#1E293B] rounded-xl text-left transition-all group"
              >
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg w-fit mb-2 group-hover:scale-110 transition-transform">
                  <Gauge className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white">Manutenções</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Histórico e itens</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Health Details Modal */}
      <Modal
        isOpen={showHealthModal}
        onClose={() => setShowHealthModal(false)}
        title={`Diagnóstico: ${vehicle.nickname || vehicle.model}`}
        subtitle="Status em tempo real de todos os subsistemas monitorados"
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
        title="Alertas & Notificações"
        subtitle={`Avisos calculados localmente para ${vehicle.nickname || vehicle.model}`}
      >
        <div className="space-y-2.5">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-300">Revisão Preventiva</h4>
              <p className="text-xs text-slate-300 mt-0.5">{nextMaintenance?.name || 'Revisão recomendada'} próxima.</p>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-start gap-3">
            <CircleDot className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-blue-300">Calibragem dos Pneus</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                {isMoto 
                  ? 'Verifique 29 PSI dianteiro e 33 PSI traseiro a frio.' 
                  : 'Verifique 31 PSI dianteiros e 26 PSI traseiros a frio.'}
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
