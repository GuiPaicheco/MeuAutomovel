import React, { useState } from 'react';
import { Vehicle, VehicleType } from '../../domain/types';
import { Modal } from '../ui/Modal';
import { Car, Bike, Plus, Check, Trash2, Edit3, Shield, Gauge, Fuel, ChevronRight } from 'lucide-react';

interface GarageModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicles: Vehicle[];
  activeVehicleId: string;
  onSelectVehicle: (id: string) => void;
  onOpenAddVehicle: (type?: VehicleType) => void;
  onOpenEditVehicle: (vehicle: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
}

export const GarageModal: React.FC<GarageModalProps> = ({
  isOpen,
  onClose,
  vehicles,
  activeVehicleId,
  onSelectVehicle,
  onOpenAddVehicle,
  onOpenEditVehicle,
  onDeleteVehicle
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSwitch = (id: string) => {
    onSelectVehicle(id);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Garagem / Meus Veículos"
      subtitle="Gerencie seus carros e motos cadastrados"
    >
      <div className="space-y-4">
        {/* Quick Add Buttons Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => {
              onClose();
              onOpenAddVehicle('carro');
            }}
            className="p-3 bg-gradient-to-r from-blue-600/20 to-blue-500/10 hover:from-blue-600/30 hover:to-blue-500/20 border border-blue-500/30 rounded-xl flex items-center justify-center gap-2 text-blue-400 font-semibold text-xs transition-all active:scale-95"
          >
            <Car className="w-4 h-4 stroke-[2.5]" />
            <span>+ Cadastrar Carro</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenAddVehicle('moto');
            }}
            className="p-3 bg-gradient-to-r from-teal-600/20 to-teal-500/10 hover:from-teal-600/30 hover:to-teal-500/20 border border-teal-500/30 rounded-xl flex items-center justify-center gap-2 text-teal-400 font-semibold text-xs transition-all active:scale-95"
          >
            <Bike className="w-4 h-4 stroke-[2.5]" />
            <span>+ Cadastrar Moto</span>
          </button>
        </div>

        {/* Vehicles List */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-slate-400 px-1">
            Veículos na garagem ({vehicles.length})
          </span>

          {vehicles.map((v) => {
            const isActive = v.id === activeVehicleId;
            const isMoto = v.type === 'moto';
            const Icon = isMoto ? Bike : Car;

            return (
              <div
                key={v.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-emerald-500/15 via-[#0F1826] to-[#0A0F1A] border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                    : 'bg-[#0A0F1A] border-[#182335] hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  {/* Left: Type Icon & Info */}
                  <div 
                    onClick={() => handleSwitch(v.id)}
                    className="flex items-start gap-3 flex-1 cursor-pointer"
                  >
                    <div className={`p-2.5 rounded-xl flex-shrink-0 mt-0.5 ${
                      isMoto 
                        ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' 
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white truncate">
                          {v.nickname || `${v.brand} ${v.model}`}
                        </h4>
                        {isActive && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-0.5">
                            <Check className="w-3 h-3 stroke-[3]" /> Ativo
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 mt-0.5 truncate">
                        {v.brand} {v.model} {v.version ? `• ${v.version}` : ''} {v.engine ? `(${v.engine})` : ''} • {v.year}
                      </p>

                      <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-300">
                        <span className="flex items-center gap-1 font-mono">
                          <Gauge className="w-3.5 h-3.5 text-slate-400" />
                          {v.current_km.toLocaleString('pt-BR')} km
                        </span>
                        <span className="flex items-center gap-1 font-mono text-slate-400">
                          {v.plate ? `Placa ${v.plate}` : v.fuel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenEditVehicle(v);
                      }}
                      className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 transition-colors"
                      title="Editar veículo"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {vehicles.length > 1 && (
                      <button
                        onClick={() => setConfirmDeleteId(confirmDeleteId === v.id ? null : v.id)}
                        className="p-2 text-rose-400/70 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                        title="Excluir veículo"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Confirm Delete Banner */}
                {confirmDeleteId === v.id && (
                  <div className="mt-3 p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center justify-between text-xs animate-in fade-in duration-150">
                    <span className="text-rose-300 font-medium">Excluir este veículo da garagem?</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1 text-slate-400 hover:text-white"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => {
                          onDeleteVehicle(v.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg"
                      >
                        Confirmar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};
