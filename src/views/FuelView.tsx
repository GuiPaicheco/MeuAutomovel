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
  Filter 
} from 'lucide-react';

interface FuelViewProps {
  vehicle: Vehicle;
  fuelPrices: FuelPrice[];
  refuels: Refuel[];
  settings: AppSettings;
  onUpdatePrices: (prices: FuelPrice[]) => void;
  onAddRefuel: (refuel: Omit<Refuel, 'id' | 'created_at'>) => void;
}

export const FuelView: React.FC<FuelViewProps> = ({
  vehicle,
  fuelPrices,
  refuels,
  settings,
  onUpdatePrices,
  onAddRefuel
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
  const [formLiters, setFormLiters] = useState('38.5');
  const [formPricePerLiter, setFormPricePerLiter] = useState('6.19');
  const [formOdometer, setFormOdometer] = useState(vehicle.current_km.toString());
  const [formStation, setFormStation] = useState('Posto Ipiranga');
  const [formNotes, setFormNotes] = useState('');

  // Form states for updating prices
  const [priceEtanol, setPriceEtanol] = useState(
    (fuelPrices.find(p => p.fuel_type === 'etanol')?.price || 4.29).toString()
  );
  const [priceComum, setPriceComum] = useState(
    (fuelPrices.find(p => p.fuel_type === 'gasolina_comum')?.price || 5.99).toString()
  );
  const [priceAditivada, setPriceAditivada] = useState(
    (fuelPrices.find(p => p.fuel_type === 'gasolina_aditivada')?.price || 6.19).toString()
  );

  const recommendation = calculateFuelRecommendation(fuelPrices, settings, refuels);
  const analytics = computeFuelAnalytics(refuels);

  const handleSavePrices = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: FuelPrice[] = [
      { id: 'price-etanol', fuel_type: 'etanol', price: parseFloat(priceEtanol) || 4.29, updated_at: new Date().toISOString() },
      { id: 'price-comum', fuel_type: 'gasolina_comum', price: parseFloat(priceComum) || 5.99, updated_at: new Date().toISOString() },
      { id: 'price-aditivada', fuel_type: 'gasolina_aditivada', price: parseFloat(priceAditivada) || 6.19, updated_at: new Date().toISOString() },
    ];
    onUpdatePrices(updated);
    setShowPriceModal(false);
  };

  const handleSaveRefuel = (e: React.FormEvent) => {
    e.preventDefault();
    const liters = parseFloat(formLiters) || 0;
    const pricePerLiter = parseFloat(formPricePerLiter) || 0;
    const odometer = parseInt(formOdometer) || vehicle.current_km;
    const totalAmount = liters * pricePerLiter;

    // Calculate km/l and cost/km from previous refuel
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
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none">
      {/* Header */}
      <Header 
        title="Combustível" 
        subtitle="Controle, consumo e recomendação inteligente"
        rightAction={{
          icon: 'plus',
          onClick: () => setShowAddModal(true)
        }}
      />

      {/* 3 Main Tabs: [Resumo | Abastecimentos | Análises] */}
      <div className="p-4 pb-0 max-w-md mx-auto">
        <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
          <button
            onClick={() => setActiveTab('resumo')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'resumo' 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Resumo
          </button>
          <button
            onClick={() => setActiveTab('abastecimentos')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'abastecimentos' 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Abastecimentos
          </button>
          <button
            onClick={() => setActiveTab('analises')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'analises' 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Análises
          </button>
        </div>
      </div>

      {/* Subtab 1: Resumo */}
      {activeTab === 'resumo' && (
        <div className="p-4 space-y-4 max-w-md mx-auto animate-in fade-in duration-200">
          {/* Price Cards Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-slate-400">Preços informados</span>
              <button 
                onClick={() => setShowPriceModal(true)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Atualizar
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="fiesta-card p-3 flex flex-col justify-between">
                <span className="text-[11px] text-emerald-400 font-bold">Etanol</span>
                <div className="mt-1">
                  <span className="text-base font-bold text-white tracking-tight">
                    R$ {priceEtanol}
                  </span>
                  <span className="text-[10px] text-slate-400 block">/L</span>
                </div>
              </div>

              <div className="fiesta-card p-3 flex flex-col justify-between">
                <span className="text-[11px] text-slate-300 font-bold">Gasolina Comum</span>
                <div className="mt-1">
                  <span className="text-base font-bold text-white tracking-tight">
                    R$ {priceComum}
                  </span>
                  <span className="text-[10px] text-slate-400 block">/L</span>
                </div>
              </div>

              <div className="fiesta-card p-3 flex flex-col justify-between border-blue-500/30">
                <span className="text-[11px] text-blue-400 font-bold">Gasolina Aditivada</span>
                <div className="mt-1">
                  <span className="text-base font-bold text-white tracking-tight">
                    R$ {priceAditivada}
                  </span>
                  <span className="text-[10px] text-slate-400 block">/L</span>
                </div>
              </div>
            </div>
          </div>

          {/* Qual combustível compensa? Card */}
          <div className="fiesta-card p-4 space-y-3">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                Qual combustível compensa?
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Regra dos 70% • Baseado em 50 km vias rápidas + 20 km subidas diárias
              </p>
            </div>

            <div className="flex items-center gap-4 bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
              {/* Gauge Meter */}
              <div className="flex-shrink-0">
                <GaugeMeter ratio={recommendation.price_ratio} threshold={recommendation.threshold_ratio} />
              </div>

              {/* Best choice badge and summary */}
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Melhor escolha hoje</span>
                <h4 className="text-sm font-extrabold text-emerald-400 tracking-wide mt-0.5">
                  {recommendation.recommended_title}
                </h4>
                <div className="text-xs text-slate-200 mt-1 font-medium">
                  Custo estimado <span className="text-white font-bold">R$ {recommendation.best_cost_per_km.toFixed(2)}</span> /km
                </div>
              </div>
            </div>

            {/* Motivo detalhado */}
            <div className="text-xs text-slate-300 bg-[#0A0F1A] p-3 rounded-lg border border-slate-800/80 leading-relaxed">
              <strong className="text-slate-200">Motivo:</strong> {recommendation.reason}
            </div>
          </div>

          {/* Últimos 30 dias Card */}
          <div className="fiesta-card p-4 space-y-3">
            <h3 className="text-sm font-bold text-white tracking-tight">
              Últimos 30 dias
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                <span className="text-[11px] text-slate-400">Gasto total</span>
                <div className="text-base font-bold text-white mt-0.5">
                  R$ {analytics.total_spent_30d.toFixed(2)}
                </div>
              </div>

              <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                <span className="text-[11px] text-slate-400">Litros</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {analytics.total_liters_30d.toFixed(1)} L
                </div>
              </div>

              <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                <span className="text-[11px] text-slate-400">Média</span>
                <div className="text-base font-bold text-white mt-0.5">
                  {analytics.average_km_per_liter.toFixed(1)} km/L
                </div>
              </div>

              <div className="bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
                <span className="text-[11px] text-slate-400">Custo médio</span>
                <div className="text-base font-bold text-white mt-0.5">
                  R$ {analytics.average_cost_per_km.toFixed(2)} /km
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: Abastecimentos */}
      {activeTab === 'abastecimentos' && (
        <div className="p-4 space-y-3 max-w-md mx-auto animate-in fade-in duration-200">
          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'gasolina_aditivada', label: 'Gasolina Aditivada' },
              { id: 'etanol', label: 'Etanol' },
              { id: 'gasolina_comum', label: 'Gasolina Comum' }
            ].map(chip => (
              <button
                key={chip.id}
                onClick={() => setFilterFuel(chip.id)}
                className={`px-3 py-1 text-xs rounded-full whitespace-nowrap transition-colors ${
                  filterFuel === chip.id
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold'
                    : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Refuels List */}
          <div className="space-y-2.5">
            {filteredRefuels.map((refuel) => (
              <div 
                key={refuel.id}
                className="fiesta-card p-3.5 space-y-2 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg flex-shrink-0">
                      <Fuel className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block font-mono">
                        {refuel.date}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {refuel.fuel_type === 'etanol' ? 'Etanol' : refuel.fuel_type === 'gasolina_aditivada' ? 'Gasolina Aditivada' : 'Gasolina Comum'}
                      </h4>
                    </div>
                  </div>

                  {refuel.km_per_liter && (
                    <span className="text-xs font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
                      {refuel.km_per_liter.toFixed(1)} km/L
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 pt-1 border-t border-slate-800/80">
                  <span>
                    {refuel.liters.toFixed(1)} L • R$ {refuel.price_per_liter.toFixed(2)}/L
                  </span>
                  <span className="font-bold text-white">
                    R$ {refuel.total_amount.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Hodômetro: <strong className="text-slate-300 font-mono">{refuel.odometer.toLocaleString('pt-BR')} km</strong></span>
                  {refuel.gas_station && <span>{refuel.gas_station}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 3: Análises */}
      {activeTab === 'analises' && (
        <div className="p-4 space-y-4 max-w-md mx-auto animate-in fade-in duration-200">
          <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
            <button
              onClick={() => setAnalyticsSubtab('consumo')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                analyticsSubtab === 'consumo' ? 'bg-emerald-500 text-white' : 'text-slate-400'
              }`}
            >
              Consumo
            </button>
            <button
              onClick={() => setAnalyticsSubtab('custo')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
                analyticsSubtab === 'custo' ? 'bg-emerald-500 text-white' : 'text-slate-400'
              }`}
            >
              Custo/km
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

          <FuelCharts stats={analytics} type={analyticsSubtab} />
        </div>
      )}

      {/* Modal: Registrar Abastecimento */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Registrar Abastecimento"
        subtitle="Adicione os dados do abastecimento em poucos toques"
      >
        <form onSubmit={handleSaveRefuel} className="space-y-3">
          <div>
            <label className="text-xs text-slate-300 block mb-1">Combustível</label>
            <select
              value={formFuelType}
              onChange={(e) => setFormFuelType(e.target.value as FuelType)}
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            >
              <option value="gasolina_aditivada">Gasolina Aditivada (Recomendada)</option>
              <option value="etanol">Etanol</option>
              <option value="gasolina_comum">Gasolina Comum</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-300 block mb-1">Litros</label>
              <input
                type="number"
                step="0.01"
                value={formLiters}
                onChange={(e) => setFormLiters(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-slate-300 block mb-1">Preço / Litro (R$)</label>
              <input
                type="number"
                step="0.01"
                value={formPricePerLiter}
                onChange={(e) => setFormPricePerLiter(e.target.value)}
                required
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Quilometragem (km)</label>
            <input
              type="number"
              value={formOdometer}
              onChange={(e) => setFormOdometer(e.target.value)}
              required
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1">Posto de Combustível</label>
            <input
              type="text"
              value={formStation}
              onChange={(e) => setFormStation(e.target.value)}
              placeholder="Ex: Posto Ipiranga"
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 font-bold text-white rounded-xl shadow-lg active:scale-98 transition-all mt-2"
          >
            Salvar Abastecimento
          </button>
        </form>
      </Modal>

      {/* Modal: Atualizar Preços */}
      <Modal
        isOpen={showPriceModal}
        onClose={() => setShowPriceModal(false)}
        title="Atualizar Preços dos Combustíveis"
        subtitle="Alimenta o cálculo de recomendação inteligente do Fiesta"
      >
        <form onSubmit={handleSavePrices} className="space-y-3">
          <div>
            <label className="text-xs text-emerald-400 block mb-1 font-semibold">Etanol (R$ / Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceEtanol}
              onChange={(e) => setPriceEtanol(e.target.value)}
              required
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1 font-semibold">Gasolina Comum (R$ / Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceComum}
              onChange={(e) => setPriceComum(e.target.value)}
              required
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-blue-400 block mb-1 font-semibold">Gasolina Aditivada (R$ / Litro)</label>
            <input
              type="number"
              step="0.01"
              value={priceAditivada}
              onChange={(e) => setPriceAditivada(e.target.value)}
              required
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2.5 text-sm text-white focus:border-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 font-bold text-white rounded-xl shadow-lg active:scale-98 transition-all mt-2"
          >
            Salvar Preços
          </button>
        </form>
      </Modal>
    </div>
  );
};
