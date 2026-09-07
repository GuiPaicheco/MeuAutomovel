import React, { useState } from 'react';
import { 
  MaintenanceItem, 
  MaintenanceLog, 
  Vehicle, 
  AppSettings 
} from '../domain/types';
import { Header } from '../components/layout/Header';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Modal } from '../components/ui/Modal';
import { computeMaintenanceStatus } from '../domain/maintenanceEngine';
import { 
  Wrench, 
  Droplet, 
  Filter, 
  CircleDot, 
  Compass, 
  Wind, 
  Zap, 
  Disc, 
  CheckCircle2, 
  Calendar, 
  Plus, 
  ChevronRight, 
  ArrowLeft,
  ShieldCheck,
  Building,
  DollarSign,
  Clock,
  AlertTriangle
} from 'lucide-react';

interface MaintenanceViewProps {
  vehicle: Vehicle;
  maintenanceItems: MaintenanceItem[];
  maintenanceLogs: MaintenanceLog[];
  settings: AppSettings;
  selectedItem?: MaintenanceItem | null;
  onSelectItem?: (item: MaintenanceItem | null) => void;
  onAddMaintenanceLog: (log: Omit<MaintenanceLog, 'id' | 'created_at'>) => void;
  onOpenGarage?: () => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({
  vehicle,
  maintenanceItems,
  maintenanceLogs,
  settings,
  selectedItem,
  onSelectItem,
  onAddMaintenanceLog,
  onOpenGarage
}) => {
  const [activeTab, setActiveTab] = useState<'proximas' | 'historico'>('proximas');
  const [showLogModal, setShowLogModal] = useState(false);
  const [activeDetailItem, setActiveDetailItem] = useState<MaintenanceItem | null>(selectedItem || null);

  // Form states for registering maintenance log
  const [logItemName, setLogItemName] = useState('Troca de óleo do motor');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [logOdometer, setLogOdometer] = useState(vehicle.current_km.toString());
  const [logCost, setLogCost] = useState('350.00');
  const [logWorkshop, setLogWorkshop] = useState('Oficina Especializada');
  const [logParts, setLogParts] = useState('Peças e fluidos originais');
  const [logNotes, setLogNotes] = useState('Revisão realizada com sucesso.');

  const getMaintIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplet': return Droplet;
      case 'Filter': return Filter;
      case 'CircleDot': return CircleDot;
      case 'Compass': return Compass;
      case 'Wind': return Wind;
      case 'Zap': return Zap;
      case 'Disc': return Disc;
      default: return Wrench;
    }
  };

  const handleOpenDetail = (item: MaintenanceItem) => {
    setActiveDetailItem(item);
    if (onSelectItem) onSelectItem(item);
  };

  const handleBackFromDetail = () => {
    setActiveDetailItem(null);
    if (onSelectItem) onSelectItem(null);
  };

  const handleOpenRegisterFromDetail = () => {
    if (activeDetailItem) {
      setLogItemName(activeDetailItem.name);
      setLogOdometer(vehicle.current_km.toString());
    }
    setShowLogModal(true);
  };

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMaintenanceLog({
      vehicle_id: vehicle.id,
      maintenance_item_id: activeDetailItem?.id,
      item_name: logItemName,
      date: logDate,
      odometer: parseInt(logOdometer) || vehicle.current_km,
      cost: parseFloat(logCost) || 0,
      workshop: logWorkshop,
      parts: logParts,
      notes: logNotes
    });
    setShowLogModal(false);
    setActiveDetailItem(null);
  };

  // If Detail View is active, render Detail Screen
  if (activeDetailItem) {
    const statusResult = computeMaintenanceStatus(
      activeDetailItem, 
      vehicle.current_km, 
      new Date(), 
      settings.severe_usage_enabled
    );
    const Icon = getMaintIcon(activeDetailItem.icon);
    const intervalKm = settings.severe_usage_enabled ? activeDetailItem.severe_interval_km : activeDetailItem.interval_km;
    const intervalMonths = settings.severe_usage_enabled ? activeDetailItem.severe_interval_months : activeDetailItem.interval_months;
    const kmDrivenSinceLast = Math.max(0, vehicle.current_km - (activeDetailItem.last_odometer || 0));
    
    const lastDate = activeDetailItem.last_date ? new Date(activeDetailItem.last_date) : new Date();
    const monthsPassed = Math.max(1, Math.round((new Date().getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24 * 30)));

    return (
      <div className="min-h-screen bg-[#070B11] text-slate-100 pb-28 select-none animate-in fade-in duration-200">
        <Header 
          title="Detalhes da manutenção" 
          showBack={true} 
          onBack={handleBackFromDetail}
          activeVehicle={vehicle}
          onOpenGarage={onOpenGarage}
        />

        <div className="max-w-md md:max-w-2xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
          {/* Main Hero Card */}
          <div className="fiesta-card p-5 sm:p-6 flex flex-col items-center text-center space-y-3">
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400 shadow-md">
              <Icon className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {activeDetailItem.name}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {activeDetailItem.description || `Categoria: ${activeDetailItem.category}`}
              </p>
            </div>

            <div className="w-full pt-2">
              <ProgressBar 
                percentage={statusResult.progress_percent} 
                color={statusResult.status_badge_color}
                height="md"
              />
              <div className="flex justify-between items-center text-[11px] text-slate-400 mt-2 font-mono">
                <span>0 km</span>
                <span className="text-amber-400 font-bold">{statusResult.progress_percent}% percorrido</span>
                <span>{intervalKm.toLocaleString('pt-BR')} km</span>
              </div>
            </div>
          </div>

          {/* 3 Metric Cards Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="fiesta-card p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-medium">Status</span>
              <div className="mt-1">
                <span className={`text-xs font-bold px-2 py-0.5 rounded border ${
                  statusResult.status === 'atrasada' ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' :
                  statusResult.status === 'atencao' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                  'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                }`}>
                  {statusResult.status_label}
                </span>
              </div>
            </div>

            <div className="fiesta-card p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-medium">Faltam</span>
              <div className="text-sm font-bold text-white mt-1 font-mono">
                {Math.max(0, statusResult.remaining_km).toLocaleString('pt-BR')} km
              </div>
            </div>

            <div className="fiesta-card p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-medium">Prazo</span>
              <div className="text-sm font-bold text-white mt-1 font-mono">
                {statusResult.remaining_months} meses
              </div>
            </div>
          </div>

          {/* Technical Specs & Intervals */}
          <div className="fiesta-card p-4 sm:p-5 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Intervalos Recomendados</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Intervalo Normal</span>
                <span className="text-white font-medium">{activeDetailItem.interval_km.toLocaleString('pt-BR')} km ou {activeDetailItem.interval_months} meses</span>
              </div>

              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Uso Severo</span>
                <span className="text-amber-400 font-medium">{activeDetailItem.severe_interval_km.toLocaleString('pt-BR')} km ou {activeDetailItem.severe_interval_months} meses</span>
              </div>

              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Última Execução</span>
                <span className="text-slate-200 font-mono">
                  {activeDetailItem.last_odometer.toLocaleString('pt-BR')} km ({activeDetailItem.last_date ? new Date(activeDetailItem.last_date).toLocaleDateString('pt-BR') : 'Não inf.'})
                </span>
              </div>

              <div className="flex justify-between py-2">
                <span className="text-slate-400">Próxima Execução</span>
                <span className="text-white font-bold font-mono">
                  {(activeDetailItem.last_odometer + intervalKm).toLocaleString('pt-BR')} km
                </span>
              </div>
            </div>
          </div>

          {/* Checklist de Itens */}
          {activeDetailItem.checklist && activeDetailItem.checklist.length > 0 && (
            <div className="fiesta-card p-4 sm:p-5 space-y-3">
              <h3 className="text-sm font-bold text-white tracking-tight">
                Checklist do Procedimento
              </h3>

              <div className="space-y-2">
                {activeDetailItem.checklist.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Action */}
          <div className="pt-2">
            <button
              onClick={handleOpenRegisterFromDetail}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Registrar Esta Manutenção Realizada</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main List Screen
  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-28 select-none">
      <Header 
        title="Manutenções" 
        subtitle={`Plano preventivo para ${vehicle.nickname || vehicle.model}`}
        activeVehicle={vehicle}
        onOpenGarage={onOpenGarage}
        rightAction={{
          icon: 'plus',
          onClick: () => setShowLogModal(true)
        }}
      />

      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* 2 Main Tabs: [Próximas | Histórico] */}
        <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
          <button
            onClick={() => setActiveTab('proximas')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'proximas'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Plano Preventivo ({maintenanceItems.length})
          </button>
          <button
            onClick={() => setActiveTab('historico')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'historico'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Histórico Realizado ({maintenanceLogs.length})
          </button>
        </div>

        {/* Tab 1: Próximas Manutenções */}
        {activeTab === 'proximas' && (
          <div className="space-y-3.5 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {maintenanceItems.map((item) => {
                const statusResult = computeMaintenanceStatus(
                  item, 
                  vehicle.current_km, 
                  new Date(), 
                  settings.severe_usage_enabled
                );
                const Icon = getMaintIcon(item.icon);

                return (
                  <div
                    key={item.id}
                    onClick={() => handleOpenDetail(item)}
                    className="fiesta-card p-4 cursor-pointer hover:border-slate-500 transition-all active:scale-[0.99] group space-y-2.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-slate-800/80 rounded-xl text-slate-300 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[11px] text-slate-400">
                              {statusResult.due_summary_text}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase flex-shrink-0 ${
                          statusResult.status === 'atrasada' ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' :
                          statusResult.status === 'atencao' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                          statusResult.status === 'proxima' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' :
                          'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                        }`}>
                          {statusResult.status_label}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 pt-1">
                      <ProgressBar 
                        percentage={statusResult.progress_percent} 
                        color={statusResult.status_badge_color}
                        height="sm" 
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                        <span>Último: {item.last_odometer.toLocaleString('pt-BR')} km</span>
                        <span className="text-slate-300 font-bold">{statusResult.progress_percent}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Histórico */}
        {activeTab === 'historico' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            {maintenanceLogs.length === 0 ? (
              <div className="fiesta-card p-8 text-center space-y-2">
                <Wrench className="w-8 h-8 text-slate-500 mx-auto" />
                <p className="text-xs text-slate-400">Nenhum registro de manutenção adicionado para este veículo.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {maintenanceLogs.map((log) => (
                  <div key={log.id} className="fiesta-card p-4 space-y-2 hover:border-slate-600 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white">{log.item_name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {new Date(log.date).toLocaleDateString('pt-BR')} • {log.workshop || 'Oficina não inf.'}
                        </span>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-white font-mono">
                        R$ {log.cost.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2">{log.parts}</p>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>Km: {log.odometer.toLocaleString('pt-BR')} km</span>
                      {log.notes && <span className="truncate max-w-[180px]">{log.notes}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal: Registrar Manutenção */}
      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Registrar Manutenção"
        subtitle={`Adicionar histórico ao veículo ${vehicle.nickname || vehicle.model}`}
      >
        <form onSubmit={handleSubmitLog} className="space-y-3.5 text-xs">
          <div>
            <label className="text-slate-400 block mb-1 font-medium">Item / Serviço Realizado</label>
            <input
              type="text"
              value={logItemName}
              onChange={(e) => setLogItemName(e.target.value)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Data</label>
              <input
                type="date"
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-medium">Quilometragem (km)</label>
              <input
                type="number"
                value={logOdometer}
                onChange={(e) => setLogOdometer(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Valor Total (R$)</label>
              <input
                type="number"
                step="0.01"
                value={logCost}
                onChange={(e) => setLogCost(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-medium">Oficina / Mecânica</label>
              <input
                type="text"
                value={logWorkshop}
                onChange={(e) => setLogWorkshop(e.target.value)}
                placeholder="Nome da oficina"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Peças & Especificações</label>
            <input
              type="text"
              value={logParts}
              onChange={(e) => setLogParts(e.target.value)}
              placeholder="Ex: Óleo sintético 5W-20, filtro original, pastilhas Fras-le"
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Observações</label>
            <textarea
              value={logNotes}
              onChange={(e) => setLogNotes(e.target.value)}
              placeholder="Ex: Próxima troca sugerida com 10.000 km"
              rows={2}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowLogModal(false)}
              className="px-4 py-2 text-slate-400 hover:text-white rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20"
            >
              Salvar Registro
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
