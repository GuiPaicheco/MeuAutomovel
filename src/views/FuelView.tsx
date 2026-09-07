import React, { useState } from 'react';
import {
  FuelPrice,
  Refuel,
  FuelType,
  AppSettings,
  Vehicle
} from '../domain/types';
import { Header } from '../components/layout/Header';
import { GaugeMeter } from '../components/ui/GaugeMeter';
import { FuelCharts } from '../components/charts/FuelCharts';
import { Modal } from '../components/ui/Modal';
import { calculateFuelRecommendation, computeFuelAnalytics } from '../domain/fuelCalculator';
import {
  Plus,
  Edit3,
  Fuel,
  Calendar,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  MapPin,
  Filter,
  Info,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface FuelViewProps {
  vehicle: Vehicle;
  fuelPrices: FuelPrice[];
  refuels: Refuel[];
  settings: AppSettings;
  onUpdatePrices: (prices: FuelPrice[]) => void;
  onAddRefuel: (refuel: Omit<Refuel, 'id' | 'created_at'>) => void;
  onOpenGarage?: () => void;
}

export const FuelView: React.FC<FuelViewProps> = ({
  vehicle,
  fuelPrices,
  refuels,
  settings,
  onUpdatePrices,
  onAddRefuel,
  onOpenGarage
}) => {
  const [activeTab, setActiveTab] = useState<'resumo' | 'abastecimentos' | 'analises'>('resumo');
  const [analyticsSubtab, setAnalyticsSubtab] = useState<'consumo' | 'custo' | 'gastos'>('consumo');
  const [filterFuel, setFilterFuel] = useState<string>('todos');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);

  // Form states for adding refuel
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formFuelType, setFormFuelType] = useState<FuelType>('gasolina_aditivada');
  const [formLiters, setFormLiters] = useState(vehicle.type === 'moto' ? '12.0' : '38.5');
  const [formPricePerLiter, setFormPricePerLiter] = useState('6.19');
  const [formOdometer, setFormOdometer] = useState(vehicle.current_km.toString());
  const [formStation, setFormStation] = useState('Posto Ipiranga');
  const [formNotes, setFormNotes] = useState('');

  // Form states for updating prices
  const [priceEtanol, setPriceEtanol] = useState(
    fuelPrices.find(p => p.fuel_type === 'etanol')?.price.toString() || '4.29'
  );
  const [priceComum, setPriceComum] = useState(
    fuelPrices.find(p => p.fuel_type === 'gasolina_comum')?.price.toString() || '5.99'
  );
  const [priceAditivada, setPriceAditivada] = useState(
    fuelPrices.find(p => p.fuel_type === 'gasolina_aditivada')?.price.toString() || '6.19'
  );

  // Calculations
  const recommendation = calculateFuelRecommendation(fuelPrices, settings, refuels);
  const analytics = computeFuelAnalytics(refuels);

  const refuels30d = refuels.filter(r => {
    const diffDays = (Date.now() - new Date(r.date).getTime()) / (1000 * 60 * 60 * 24);
    return diffDays <= 30;
  });
  const totalKm30d = refuels30d.reduce((s, r) => s + (r.km_traveled || 0), 0);
  const refuelsCount30d = refuels30d.length;

  const handleSavePrices = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedPrices: FuelPrice[] = [
      { id: 'price-etanol', fuel_type: 'etanol', price: parseFloat(priceEtanol) || 4.29, updated_at: new Date().toISOString() },
      { id: 'price-comum', fuel_type: 'gasolina_comum', price: parseFloat(priceComum) || 5.99, updated_at: new Date().toISOString() },
      { id: 'price-aditivada', fuel_type: 'gasolina_aditivada', price: parseFloat(priceAditivada) || 6.19, updated_at: new Date().toISOString() },
    ];
    onUpdatePrices(updatedPrices);
    setShowPriceModal(false);
  };

  const handleAddRefuelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const liters = parseFloat(formLiters) || 0;
    const pricePerLiter = parseFloat(formPricePerLiter) || 0;
    const odometer = parseInt(formOdometer) || vehicle.current_km;
    const totalAmount = Number((liters * pricePerLiter).toFixed(2));

    // Calculate km/L if previous refuel exists
    let kmTraveled: number | undefined;
    let kmPerLiter: number | undefined;
    let costPerKm: number | undefined;

    if (refuels.length > 0) {
      const prevRefuel = refuels[0];
      if (odometer > prevRefuel.odometer) {
        kmTraveled = odometer - prevRefuel.odometer;
        if (liters > 0) {
          kmPerLiter = Number((kmTraveled / liters).toFixed(1));
          costPerKm = Number((totalAmount / kmTraveled).toFixed(2));
        }
      }
    }

    onAddRefuel({
      vehicle_id: vehicle.id,
      date: formDate,
      fuel_type: formFuelType,
      liters,
      price_per_liter: pricePerLiter,
      total_amount: totalAmount,
      odometer,
      km_traveled: kmTraveled,
      km_per_liter: kmPerLiter,
      cost_per_km: costPerKm,
      gas_station: formStation,
      notes: formNotes
    });

    setShowAddModal(false);
  };

  const filteredRefuels = refuels.filter(r => {
    if (filterFuel === 'todos') return true;
    return r.fuel_type === filterFuel;
  });

  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-28 select-none">
      {/* Header */}
      <Header
        title="Combustível"
        subtitle={`Gestão e preços para ${vehicle.nickname || vehicle.model}`}
        activeVehicle={vehicle}
        onOpenGarage={onOpenGarage}
        rightAction={{
          icon: 'plus',
          onClick: () => setShowAddModal(true)
        }}
      />

      {/* Responsive Container */}
      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* 3 Main Tabs: [Resumo | Abastecimentos | Análises] */}
        <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
          <button
            onClick={() => setActiveTab('resumo')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'resumo'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Resumo & Recomendação
          </button>
          <button
            onClick={() => setActiveTab('abastecimentos')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'abastecimentos'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Histórico ({refuels.length})
          </button>
          <button
            onClick={() => setActiveTab('analises')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'analises'
                ? 'bg-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Estatísticas & Gráficos
          </button>
        </div>

        {/* Subtab 1: Resumo */}
        {activeTab === 'resumo' && (
          <div className="space-y-4 md:space-y-6 animate-in fade-in duration-200">
            {/* Tablet 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
              {/* Left: Prices & Recommendation (7 cols) */}
              <div className="md:col-span-7 space-y-4">
                {/* Price Cards Grid */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-slate-400">Preços informados</span>
                    <button
                      onClick={() => setShowPriceModal(true)}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Atualizar Preços
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="fiesta-card p-3 flex flex-col justify-between">
                      <span className="text-xs text-emerald-400 font-bold uppercase">Etanol</span>
                      <div className="mt-1">
                        <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                          R$ {parseFloat(priceEtanol).toFixed(2)}
                        </span>
                        <span className="text-[10px] text-slate-400 block">/Litro</span>
                      </div>
                    </div>

                    <div className="fiesta-card p-3 flex flex-col justify-between">
                      <span className="text-xs text-slate-300 font-bold uppercase">Comum</span>
                      <div className="mt-1">
                        <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                          R$ {parseFloat(priceComum).toFixed(2)}
                        </span>
                        <span className="text-[10px] text-slate-400 block">/Litro</span>
                      </div>
                    </div>

                    <div className="fiesta-card p-3 flex flex-col justify-between border-blue-500/30">
                      <span className="text-xs text-blue-400 font-bold uppercase">Aditivada</span>
                      <div className="mt-1">
                        <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                          R$ {parseFloat(priceAditivada).toFixed(2)}
                        </span>
                        <span className="text-[10px] text-slate-400 block">/Litro</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Qual combustível compensa? Card */}
                <div className="fiesta-card p-4 sm:p-5 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-200 tracking-tight flex items-center gap-2">
                      <Info className="w-4 h-4 text-blue-400" /> Qual combustível compensa?
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">
                      Relação: {(recommendation.price_ratio * 100).toFixed(1)}%
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Seguindo a paridade técnica de 70%, o Etanol compensa quando seu valor for até 70% da gasolina.
                  </p>

                  <div className="flex items-center gap-4 bg-[#0A0F1A] p-3.5 rounded-xl border border-[#172233]">
                    {/* Gauge Meter */}
                    <div className="flex-shrink-0">
                      <GaugeMeter ratio={recommendation.price_ratio} threshold={recommendation.threshold_ratio} />
                    </div>

                    {/* Best choice badge and summary */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-slate-400 block uppercase font-medium">Recomendação Inteligente</span>
                      <h4 className="text-sm sm:text-base font-extrabold text-emerald-400 tracking-wide mt-0.5">
                        {recommendation.recommended_title}
                      </h4>
                      <div className="text-xs text-slate-200 mt-1 font-medium">
                        Custo estimado: <span className="text-white font-bold">R$ {recommendation.best_cost_per_km.toFixed(2)}</span>/km
                      </div>
                    </div>
                  </div>

                  {/* Motivo detalhado */}
                  <div className="text-xs text-slate-300 bg-[#0A0F1A] p-3 rounded-lg border border-slate-800/80 leading-relaxed">
                    <strong className="text-slate-200 font-semibold">Análise:</strong> {recommendation.reason}
                  </div>
                </div>
              </div>

              {/* Right: Últimos 30 Dias & Quick Actions (5 cols) */}
              <div className="md:col-span-5 space-y-4">
                <div className="fiesta-card p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-400" />
                      <span>Resumo dos Últimos 30 dias</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                      <span className="text-[11px] text-slate-400">Gasto Total</span>
                      <div className="text-base font-bold text-white mt-0.5">
                        R$ {analytics.total_spent_30d.toFixed(2)}
                      </div>
                    </div>

                    <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                      <span className="text-[11px] text-slate-400">Total Abastecido</span>
                      <div className="text-base font-bold text-white mt-0.5">
                        {analytics.total_liters_30d.toFixed(1)} L
                      </div>
                    </div>

                    <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                      <span className="text-[11px] text-slate-400">Km Rodados</span>
                      <div className="text-base font-bold text-white mt-0.5">
                        {totalKm30d.toLocaleString('pt-BR')} km
                      </div>
                    </div>

                    <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                      <span className="text-[11px] text-slate-400">Abastecimentos</span>
                      <div className="text-base font-bold text-white mt-0.5">
                        {refuelsCount30d}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowAddModal(true)}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    <span>Registrar Novo Abastecimento</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Subtab 2: Abastecimentos */}
        {activeTab === 'abastecimentos' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {/* Filter Chips */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                {[
                  { id: 'todos', label: 'Todos' },
                  { id: 'gasolina_aditivada', label: 'Aditivada' },
                  { id: 'gasolina_comum', label: 'Comum' },
                  { id: 'etanol', label: 'Etanol' },
                ].map(chip => (
                  <button
                    key={chip.id}
                    onClick={() => setFilterFuel(chip.id)}
                    className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap transition-colors ${
                      filterFuel === chip.id
                        ? 'bg-emerald-500 text-white font-semibold'
                        : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-semibold rounded-lg border border-emerald-500/30 flex items-center gap-1 flex-shrink-0"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar
              </button>
            </div>

            {/* List of Refuels */}
            <div className="space-y-3">
              {filteredRefuels.length === 0 ? (
                <div className="fiesta-card p-8 text-center space-y-2">
                  <Fuel className="w-8 h-8 text-slate-500 mx-auto" />
                  <p className="text-xs text-slate-400">Nenhum abastecimento encontrado para este filtro.</p>
                </div>
              ) : (
                filteredRefuels.map((refuel) => (
                  <div
                    key={refuel.id}
                    className="fiesta-card p-4 space-y-2 hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                          <Fuel className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white capitalize">
                            {refuel.fuel_type.replace('_', ' ')}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(refuel.date).toLocaleDateString('pt-BR')} • {refuel.gas_station || 'Posto não inf.'}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-white block">
                          R$ {refuel.total_amount.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {refuel.liters.toFixed(1)} L • R$ {refuel.price_per_liter.toFixed(2)}/L
                        </span>
                      </div>
                    </div>

                    {/* Metrics Bar */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-300">
                      <span>
                        Odômetro: <strong className="text-white font-mono">{refuel.odometer.toLocaleString('pt-BR')} km</strong>
                      </span>
                      {refuel.km_per_liter && (
                        <span className="text-emerald-400 font-semibold font-mono">
                          {refuel.km_per_liter} km/L
                        </span>
                      )}
                      {refuel.cost_per_km && (
                        <span className="text-slate-400 font-mono">
                          R$ {refuel.cost_per_km.toFixed(2)}/km
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Subtab 3: Análises */}
        {activeTab === 'analises' && (
          <div className="space-y-4 md:space-y-6 animate-in fade-in duration-200">
            {/* Analytics subtabs */}
            <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B] max-w-sm">
              <button
                onClick={() => setAnalyticsSubtab('consumo')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  analyticsSubtab === 'consumo' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Consumo km/L
              </button>
              <button
                onClick={() => setAnalyticsSubtab('custo')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  analyticsSubtab === 'custo' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Custo R$/km
              </button>
              <button
                onClick={() => setAnalyticsSubtab('gastos')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  analyticsSubtab === 'gastos' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Gastos 30d
              </button>
            </div>

            {/* Charts Card */}
            <div className="fiesta-card p-4 sm:p-5 space-y-3">
              <FuelCharts stats={analytics} type={analyticsSubtab} />
            </div>
          </div>
        )}
      </div>

      {/* Modal: Registrar Abastecimento */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Novo Abastecimento"
        subtitle={`Registrar no veículo ${vehicle.nickname || vehicle.model}`}
      >
        <form onSubmit={handleAddRefuelSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="text-slate-400 block mb-1 font-medium">Data do Abastecimento</label>
            <input
              type="date"
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Tipo de Combustível</label>
            <select
              value={formFuelType}
              onChange={(e) => setFormFuelType(e.target.value as FuelType)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="gasolina_aditivada">Gasolina Aditivada</option>
              <option value="gasolina_comum">Gasolina Comum</option>
              <option value="etanol">Etanol</option>
              <option value="diesel">Diesel</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Litros</label>
              <input
                type="number"
                step="0.01"
                value={formLiters}
                onChange={(e) => setFormLiters(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-medium">Preço / Litro (R$)</label>
              <input
                type="number"
                step="0.01"
                value={formPricePerLiter}
                onChange={(e) => setFormPricePerLiter(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Odômetro (km)</label>
              <input
                type="number"
                value={formOdometer}
                onChange={(e) => setFormOdometer(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-medium">Posto</label>
              <input
                type="text"
                value={formStation}
                onChange={(e) => setFormStation(e.target.value)}
                placeholder="Shell, Ipiranga..."
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Observações</label>
            <textarea
              value={formNotes}
              onChange={(e) => setFormNotes(e.target.value)}
              placeholder="Ex: Tanque cheio, calibragem feita"
              rows={2}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 text-slate-400 hover:text-white rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20"
            >
              Salvar Abastecimento
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal: Atualizar Preços dos Postos */}
      <Modal
        isOpen={showPriceModal}
        onClose={() => setShowPriceModal(false)}
        title="Preços dos Postos"
        subtitle="Informe os preços atuais da sua região para cálculo de paridade"
      >
        <form onSubmit={handleSavePrices} className="space-y-3.5 text-xs">
          <div>
            <label className="text-slate-400 block mb-1 font-medium">Etanol (R$/Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceEtanol}
              onChange={(e) => setPriceEtanol(e.target.value)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Gasolina Comum (R$/Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceComum}
              onChange={(e) => setPriceComum(e.target.value)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium">Gasolina Aditivada (R$/Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceAditivada}
              onChange={(e) => setPriceAditivada(e.target.value)}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowPriceModal(false)}
              className="px-4 py-2 text-slate-400 hover:text-white rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20"
            >
              Salvar Preços
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
