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
  DollarSign
} from 'lucide-react';

interface MaintenanceViewProps {
  vehicle: Vehicle;
  maintenanceItems: MaintenanceItem[];
  maintenanceLogs: MaintenanceLog[];
  settings: AppSettings;
  selectedItem?: MaintenanceItem | null;
  onSelectItem?: (item: MaintenanceItem | null) => void;
  onAddMaintenanceLog: (log: Omit<MaintenanceLog, 'id' | 'created_at'>) => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({
  vehicle,
  maintenanceItems,
  maintenanceLogs,
  settings,
  selectedItem,
  onSelectItem,
  onAddMaintenanceLog
}) => {
  const [activeTab, setActiveTab] = useState<'proximas' | 'historico'>('proximas');
  const [showLogModal, setShowLogModal] = useState(false);
  const [activeDetailItem, setActiveDetailItem] = useState<MaintenanceItem | null>(selectedItem || null);

  // Form states for registering maintenance log
  const [logItemName, setLogItemName] = useState('Troca de óleo do motor');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [logOdometer, setLogOdometer] = useState(vehicle.current_km.toString());
  const [logCost, setLogCost] = useState('350.00');
  const [logWorkshop, setLogWorkshop] = useState('Oficina Especializada Ford');
  const [logParts, setLogParts] = useState('4L Óleo Motorcraft 5W-20 + Filtro de óleo original');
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

  // If Detail View is active, render Detail Screen (Screen 8)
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
    
    // Time passed since last
    const lastDate = activeDetailItem.last_date ? new Date(activeDetailItem.last_date) : new Date();
    const monthsPassed = Math.max(1, Math.round((new Date().getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24 * 30)));

    return (
      <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none animate-in fade-in duration-200">
        <Header 
          title="Detalhes da manutenção" 
          showBack={true} 
          onBack={handleBackFromDetail}
        />

        <div className="p-4 space-y-4 max-w-md mx-auto">
          {/* Main Hero Card */}
          <div className="fiesta-card p-5 flex flex-col items-center text-center space-y-3">
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400">
              <Icon className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                {activeDetailItem.name}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                A cada {intervalKm.toLocaleString('pt-BR')} km ou {intervalMonths} meses
                {settings.severe_usage_enabled && ' (Modo Uso Severo Ativo)'}
              </p>
            </div>
          </div>

          {/* Dual Progress Gauges */}
          <div className="grid grid-cols-2 gap-3">
            {/* Km Gauge */}
            <div className="fiesta-card p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Quilometragem</span>
                <span className="text-amber-400 font-bold font-mono">{statusResult.progress_percent}%</span>
              </div>
              <div className="text-sm font-bold text-white font-mono">
                {kmDrivenSinceLast.toLocaleString('pt-BR')} / {intervalKm.toLocaleString('pt-BR')} km
              </div>
              <ProgressBar percentage={statusResult.progress_percent} color="amber" height="sm" />
            </div>

            {/* Time Gauge */}
            <div className="fiesta-card p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Tempo</span>
                <span className="text-amber-400 font-bold font-mono">75%</span>
              </div>
              <div className="text-sm font-bold text-white font-mono">
                {monthsPassed} / {intervalMonths} meses
              </div>
              <ProgressBar percentage={75} color="amber" height="sm" />
            </div>
          </div>

          {/* Revision Status Info Card */}
          <div className="fiesta-card p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Próxima revisão</span>
              <span className="text-emerald-400 font-bold">
                {statusResult.due_summary_text}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
              <span className="text-slate-400">Última realização</span>
              <span className="text-slate-200 font-mono">
                {activeDetailItem.last_date} aos {(activeDetailItem.last_odometer || 0).toLocaleString('pt-BR')} km
              </span>
            </div>
          </div>

          {/* Checklist: O que deve ser feito */}
          <div className="fiesta-card p-4 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-tight">
              O que deve ser feito
            </h3>

            <div className="space-y-2">
              {activeDetailItem.checklist.map((task, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA: Registrar manutenção */}
          <button
            onClick={handleOpenRegisterFromDetail}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 font-bold text-white rounded-xl shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Registrar manutenção</span>
          </button>
        </div>

        {/* Modal de Registro */}
        <Modal
          isOpen={showLogModal}
          onClose={() => setShowLogModal(false)}
          title="Registrar Manutenção Realizada"
          subtitle="Atualiza a linha do tempo e zera o ciclo de revisão"
        >
          <form onSubmit={handleSubmitLog} className="space-y-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1">Serviço / Peça</label>
              <input
                type="text"
                value={logItemName}
                onChange={(e) => setLogItemName(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Data</label>
                <input
                  type="date"
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  required
                  className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Hodômetro (km)</label>
                <input
                  type="number"
                  value={logOdometer}
                  onChange={(e) => setLogOdometer(e.target.value)}
                  required
                  className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-300 block mb-1">Valor Total (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  value={logCost}
                  onChange={(e) => setLogCost(e.target.value)}
                  required
                  className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 block mb-1">Oficina / Mecânica</label>
                <input
                  type="text"
                  value={logWorkshop}
                  onChange={(e) => setLogWorkshop(e.target.value)}
                  className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-1">Peças e Observações</label>
              <textarea
                value={logParts}
                onChange={(e) => setLogParts(e.target.value)}
                rows={2}
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 font-bold text-white rounded-xl shadow-lg active:scale-98 transition-all mt-2"
            >
              Confirmar Manutenção
            </button>
          </form>
        </Modal>
      </div>
    );
  }

  // Main Maintenance Screen (Screen 7)
  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none">
      <Header 
        title="Manutenções" 
        subtitle="Prevenção e histórico de revisões"
        rightAction={{
          icon: 'plus',
          onClick: () => setShowLogModal(true)
        }}
      />

      {/* Tabs: [Próximas | Histórico] */}
      <div className="p-4 pb-0 max-w-md mx-auto">
        <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
          <button
            onClick={() => setActiveTab('proximas')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'proximas' 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Próximas
          </button>
          <button
            onClick={() => setActiveTab('historico')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'historico' 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Histórico
          </button>
        </div>
      </div>

      {/* Tab: Próximas */}
      {activeTab === 'proximas' && (
        <div className="p-4 space-y-3 max-w-md mx-auto animate-in fade-in duration-200">
          {maintenanceItems.map((item) => {
            const Icon = getMaintIcon(item.icon);
            const statusResult = computeMaintenanceStatus(
              item, 
              vehicle.current_km, 
              new Date(), 
              settings.severe_usage_enabled
            );

            return (
              <div
                key={item.id}
                onClick={() => handleOpenDetail(item)}
                className="fiesta-card p-3.5 flex items-center justify-between cursor-pointer hover:border-slate-600 transition-all active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400 flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white truncate">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {statusResult.due_summary_text}
                    </p>
                    <div className="mt-2 w-full">
                      <ProgressBar 
                        percentage={statusResult.progress_percent} 
                        color={statusResult.status_badge_color} 
                        height="sm" 
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0 pl-1">
                  <span className="text-xs font-bold text-slate-300 font-mono">
                    {statusResult.progress_percent}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab: Histórico */}
      {activeTab === 'historico' && (
        <div className="p-4 space-y-3 max-w-md mx-auto animate-in fade-in duration-200">
          {maintenanceLogs.length === 0 ? (
            <div className="fiesta-card p-6 text-center text-slate-400 text-xs">
              Nenhuma manutenção registrada no histórico ainda.
            </div>
          ) : (
            maintenanceLogs.map((log) => (
              <div key={log.id} className="fiesta-card p-3.5 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] text-slate-400 font-mono">{log.date}</span>
                    <h4 className="text-sm font-bold text-white">{log.item_name}</h4>
                  </div>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    R$ {log.cost.toFixed(2)}
                  </span>
                </div>

                <div className="text-xs text-slate-300 pt-1 border-t border-slate-800">
                  <p>Hodômetro: <strong className="text-white font-mono">{log.odometer.toLocaleString('pt-BR')} km</strong></p>
                  {log.workshop && <p className="text-slate-400 mt-0.5">Oficina: {log.workshop}</p>}
                  {log.parts && <p className="text-slate-400 mt-0.5 italic">{log.parts}</p>}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal: Registrar Manutenção */}
      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Registrar Manutenção"
        subtitle="Adicione uma revisão preventiva ou corretiva"
      >
        <form onSubmit={handleSubmitLog} className="space-y-3">
          <div>
            <label className="text-xs text-slate-300 block mb-1">Serviço / Peça</label>
            <input
              type="text"
              value={logItemName}
              onChange={(e) => setLogItemName(e.target.value)}
              required
              placeholder="Ex: Troca de óleo e filtro"
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1">Data</label>
              <input
                type="date"
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 block mb-1">Hodômetro (km)</label>
              <input
                type="number"
                value={logOdometer}
                onChange={(e) => setLogOdometer(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1">Valor Total (R$)</label>
              <input
                type="number"
                step="0.01"
                value={logCost}
                onChange={(e) => setLogCost(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 block mb-1">Oficina</label>
              <input
                type="text"
                value={logWorkshop}
                onChange={(e) => setLogWorkshop(e.target.value)}
                placeholder="Ex: Oficina Mecânica"
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Peças e Observações</label>
            <textarea
              value={logParts}
              onChange={(e) => setLogParts(e.target.value)}
              rows={2}
              placeholder="Detalhes dos itens substituídos..."
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 font-bold text-white rounded-xl shadow-lg active:scale-98 transition-all mt-2"
          >
            Salvar Manutenção
          </button>
        </form>
      </Modal>
    </div>
  );
};
