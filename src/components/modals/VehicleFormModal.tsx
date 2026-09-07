import React, { useState, useEffect } from 'react';
import { Vehicle, VehicleType } from '../../domain/types';
import { Modal } from '../ui/Modal';
import { Car, Bike, Sparkles, Save, CheckCircle2 } from 'lucide-react';

interface VehicleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (vehicle: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>, isEdit?: boolean, vehicleId?: string) => void;
  initialVehicle?: Vehicle | null;
  defaultType?: VehicleType;
}

interface PresetItem {
  nickname: string;
  brand: string;
  model: string;
  year: number;
  version: string;
  engine: string;
  transmission: 'manual' | 'automatica';
  doors: number;
  color: string;
  fuel: string;
}

const CAR_PRESETS: PresetItem[] = [
  {
    nickname: 'Meu Fiesta',
    brand: 'Ford',
    model: 'Fiesta',
    year: 2014,
    version: 'SE',
    engine: '1.6 TiVCT Flex',
    transmission: 'automatica',
    doors: 5,
    color: 'Preta',
    fuel: 'Flex (Etanol / Gasolina)'
  },
  {
    nickname: 'Meu Civic',
    brand: 'Honda',
    model: 'Civic',
    year: 2018,
    version: 'EXL',
    engine: '2.0 i-VTEC Flex',
    transmission: 'automatica',
    doors: 4,
    color: 'Cinza',
    fuel: 'Flex (Etanol / Gasolina)'
  },
  {
    nickname: 'Meu Onix',
    brand: 'Chevrolet',
    model: 'Onix',
    year: 2022,
    version: 'Premier',
    engine: '1.0 Turbo Flex',
    transmission: 'automatica',
    doors: 5,
    color: 'Branca',
    fuel: 'Flex (Etanol / Gasolina)'
  },
  {
    nickname: 'Meu Corolla',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2021,
    version: 'XEi',
    engine: '2.0 Dynamic Force Flex',
    transmission: 'automatica',
    doors: 4,
    color: 'Prata',
    fuel: 'Flex (Etanol / Gasolina)'
  }
];

const MOTO_PRESETS: PresetItem[] = [
  {
    nickname: 'Minha Titan 160',
    brand: 'Honda',
    model: 'CG 160',
    year: 2023,
    version: 'Titan',
    engine: '162.7cc OHC Flex',
    transmission: 'manual',
    doors: 0,
    color: 'Vermelha',
    fuel: 'Flex (Etanol / Gasolina)'
  },
  {
    nickname: 'Minha CB 500',
    brand: 'Honda',
    model: 'CB 500F',
    year: 2022,
    version: 'ABS',
    engine: '471cc DOHC Bicilíndrico',
    transmission: 'manual',
    doors: 0,
    color: 'Preta',
    fuel: 'Gasolina'
  },
  {
    nickname: 'Minha MT-07',
    brand: 'Yamaha',
    model: 'MT-07',
    year: 2023,
    version: 'Crossplane 2',
    engine: '689cc DOHC Bicilíndrico',
    transmission: 'manual',
    doors: 0,
    color: 'Azul',
    fuel: 'Gasolina'
  },
  {
    nickname: 'Minha BMW GS',
    brand: 'BMW',
    model: 'F 850 GS',
    year: 2022,
    version: 'Premium',
    engine: '853cc Bicilíndrico',
    transmission: 'manual',
    doors: 0,
    color: 'Triple Black',
    fuel: 'Gasolina'
  }
];

export const VehicleFormModal: React.FC<VehicleFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialVehicle,
  defaultType = 'carro'
}) => {
  const isEditing = !!initialVehicle;

  const [type, setType] = useState<VehicleType>(initialVehicle?.type || defaultType);
  const [nickname, setNickname] = useState(initialVehicle?.nickname || '');
  const [brand, setBrand] = useState(initialVehicle?.brand || '');
  const [model, setModel] = useState(initialVehicle?.model || '');
  const [year, setYear] = useState(initialVehicle?.year?.toString() || new Date().getFullYear().toString());
  const [version, setVersion] = useState(initialVehicle?.version || '');
  const [engine, setEngine] = useState(initialVehicle?.engine || '');
  const [transmission, setTransmission] = useState<'manual' | 'automatica'>(initialVehicle?.transmission || 'manual');
  const [doors, setDoors] = useState(initialVehicle?.doors?.toString() || '4');
  const [color, setColor] = useState(initialVehicle?.color || 'Preto');
  const [fuel, setFuel] = useState(initialVehicle?.fuel || 'Flex (Etanol / Gasolina)');
  const [plate, setPlate] = useState(initialVehicle?.plate || '');
  const [currentKm, setCurrentKm] = useState(initialVehicle?.current_km?.toString() || '50000');
  const [fuelLevelPercent, setFuelLevelPercent] = useState(initialVehicle?.fuel_level_percent?.toString() || '50');
  const [estimatedRangeKm, setEstimatedRangeKm] = useState(initialVehicle?.estimated_range_km?.toString() || '350');
  const [owner, setOwner] = useState(initialVehicle?.owner || '');
  const [notes, setNotes] = useState(initialVehicle?.notes || '');

  useEffect(() => {
    if (initialVehicle) {
      setType(initialVehicle.type || 'carro');
      setNickname(initialVehicle.nickname || '');
      setBrand(initialVehicle.brand || '');
      setModel(initialVehicle.model || '');
      setYear(initialVehicle.year?.toString() || '2020');
      setVersion(initialVehicle.version || '');
      setEngine(initialVehicle.engine || '');
      setTransmission(initialVehicle.transmission || 'manual');
      setDoors(initialVehicle.doors?.toString() || '4');
      setColor(initialVehicle.color || 'Preto');
      setFuel(initialVehicle.fuel || 'Flex (Etanol / Gasolina)');
      setPlate(initialVehicle.plate || '');
      setCurrentKm(initialVehicle.current_km?.toString() || '50000');
      setFuelLevelPercent(initialVehicle.fuel_level_percent?.toString() || '50');
      setEstimatedRangeKm(initialVehicle.estimated_range_km?.toString() || '350');
      setOwner(initialVehicle.owner || '');
      setNotes(initialVehicle.notes || '');
    } else {
      setType(defaultType);
      if (defaultType === 'moto') {
        setNickname('Minha Moto');
        setBrand('Honda');
        setModel('CG 160');
        setDoors('0');
        setTransmission('manual');
      } else {
        setNickname('Meu Carro');
        setBrand('Ford');
        setModel('Fiesta');
        setDoors('4');
      }
    }
  }, [initialVehicle, defaultType, isOpen]);

  const handleApplyPreset = (p: typeof CAR_PRESETS[0]) => {
    setNickname(p.nickname);
    setBrand(p.brand);
    setModel(p.model);
    setYear(p.year.toString());
    setVersion(p.version);
    setEngine(p.engine);
    setTransmission(p.transmission);
    setDoors(p.doors.toString());
    setColor(p.color);
    setFuel(p.fuel);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!model || !brand) return;

    const payload: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'> = {
      type,
      nickname: nickname || `${brand} ${model}`,
      brand,
      model,
      year: parseInt(year) || new Date().getFullYear(),
      version,
      engine,
      transmission,
      doors: type === 'moto' ? 0 : parseInt(doors) || 4,
      color,
      fuel,
      plate: plate.toUpperCase(),
      renavam: initialVehicle?.renavam || '',
      vin: initialVehicle?.vin || '',
      engine_number: initialVehicle?.engine_number || '',
      purchase_date: initialVehicle?.purchase_date || new Date().toISOString().split('T')[0],
      purchase_km: initialVehicle?.purchase_km || (parseInt(currentKm) || 0),
      current_km: parseInt(currentKm) || 0,
      fuel_level_percent: parseInt(fuelLevelPercent) || 50,
      estimated_range_km: parseInt(estimatedRangeKm) || 300,
      owner: owner || 'Proprietário',
      notes: notes || '',
      photo_url: initialVehicle?.photo_url
    };

    onSave(payload, isEditing, initialVehicle?.id);
    onClose();
  };

  const presets = type === 'moto' ? MOTO_PRESETS : CAR_PRESETS;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar Veículo' : 'Cadastrar Novo Veículo'}
      subtitle={isEditing ? `Alterar dados de ${initialVehicle?.nickname}` : 'Adicione um novo carro ou moto à sua garagem'}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Type Selector (Carro vs Moto) */}
        {!isEditing && (
          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold">Tipo de Veículo</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setType('carro');
                  setDoors('4');
                }}
                className={`py-3 px-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                  type === 'carro'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400 shadow-md'
                    : 'bg-[#0A0F1A] border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Car className="w-5 h-5" />
                <span>Carro / Automóvel</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setType('moto');
                  setDoors('0');
                }}
                className={`py-3 px-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                  type === 'moto'
                    ? 'bg-teal-600/20 border-teal-500 text-teal-400 shadow-md'
                    : 'bg-[#0A0F1A] border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bike className="w-5 h-5" />
                <span>Moto / Motocicleta</span>
              </button>
            </div>
          </div>
        )}

        {/* Quick Presets */}
        {!isEditing && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-semibold">Modelos sugeridos para preenchimento rápido:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="px-2.5 py-1 bg-slate-800/80 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 text-[11px] transition-colors"
                >
                  {p.brand} {p.model} {p.version}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Fields Grid */}
        <div className="space-y-3 bg-[#0A0F1A] p-3.5 rounded-xl border border-slate-800">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Apelido do Veículo</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={type === 'moto' ? 'Minha Moto' : 'Meu Carro'}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Placa (opcional)</label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="ABC1D23"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono uppercase focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Marca / Fabricante</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder={type === 'moto' ? 'Honda, Yamaha, BMW...' : 'Ford, GM, VW, Toyota...'}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Modelo</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder={type === 'moto' ? 'CG 160, CB 500, MT-07...' : 'Fiesta, Civic, Onix...'}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-slate-400 block mb-1">Ano</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Versão / Pacote</label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="SE, Titanium, ABS..."
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Motorização</label>
              <input
                type="text"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                placeholder={type === 'moto' ? '160cc, 500cc' : '1.6 TiVCT, 2.0'}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Combustível</label>
              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="Flex (Etanol / Gasolina)">Flex (Etanol / Gasolina)</option>
                <option value="Gasolina">Gasolina</option>
                <option value="Etanol">Etanol</option>
                <option value="Diesel">Diesel</option>
                <option value="Elétrico / Híbrido">Elétrico / Híbrido</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Câmbio / Transmissão</label>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value as 'manual' | 'automatica')}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="manual">Manual</option>
                <option value="automatica">Automático</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-slate-400 block mb-1">Km Atual</label>
              <input
                type="number"
                value={currentKm}
                onChange={(e) => setCurrentKm(e.target.value)}
                placeholder="50000"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Tanque (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={fuelLevelPercent}
                onChange={(e) => setFuelLevelPercent(e.target.value)}
                placeholder="50"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Cor</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Preto, Prata..."
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Observações ou Acessórios</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: Escapamento esportivo, baú traseiro, alarme, etc."
              rows={2}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>{isEditing ? 'Salvar Alterações' : 'Cadastrar Veículo'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
