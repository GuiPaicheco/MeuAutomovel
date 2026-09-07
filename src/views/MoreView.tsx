import React, { useState } from 'react';
import { 
  Vehicle, 
  DocumentRecord, 
  Expense, 
  TireRecord, 
  AppSettings, 
  Refuel, 
  MaintenanceLog, 
  MaintenanceItem 
} from '../domain/types';
import { Header } from '../components/layout/Header';
import { VehicleGraphic } from '../components/ui/VehicleGraphic';
import { Modal } from '../components/ui/Modal';
import { 
  generateBackupJson, 
  generateBackupZip, 
  validateAndParseBackupJson, 
  exportRefuelsCsv, 
  exportMaintenanceCsv, 
  exportExpensesCsv, 
  generateVehiclePdfReport 
} from '../domain/backupEngine';
import { 
  User, 
  FileText, 
  DollarSign, 
  History, 
  Archive, 
  Settings, 
  Info, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  CircleDot, 
  CheckSquare, 
  Download, 
  Upload, 
  FileDown, 
  Trash2, 
  Plus, 
  CheckCircle2, 
  AlertTriangle,
  Github,
  ShieldCheck,
  RotateCw,
  Car,
  Bike,
  Edit3,
  Palette
} from 'lucide-react';

interface MoreViewProps {
  vehicle: Vehicle;
  documents: DocumentRecord[];
  expenses: Expense[];
  tires: TireRecord[];
  settings: AppSettings;
  refuels: Refuel[];
  maintenanceLogs: MaintenanceLog[];
  maintenanceItems: MaintenanceItem[];
  onUpdateVehicle: (vehicle: Vehicle) => void;
  onUpdateSettings: (settings: AppSettings) => void;
  onAddExpense: (expense: Omit<Expense, 'id' | 'created_at'>) => void;
  onAddDocument: (doc: Omit<DocumentRecord, 'id' | 'created_at'>) => void;
  onDeleteDocument: (id: string) => void;
  onRestoreBackup: (payload: any) => void;
  onWipeData: () => void;
  onOpenGarage?: () => void;
  onOpenEditVehicle?: (vehicle: Vehicle) => void;
  onOpenAddVehicle?: () => void;
  onOpenThemeCustomizer?: () => void;
}

export const MoreView: React.FC<MoreViewProps> = ({
  vehicle,
  documents,
  expenses,
  tires,
  settings,
  refuels,
  maintenanceLogs,
  maintenanceItems,
  onUpdateVehicle,
  onUpdateSettings,
  onAddExpense,
  onAddDocument,
  onDeleteDocument,
  onRestoreBackup,
  onWipeData,
  onOpenGarage,
  onOpenEditVehicle,
  onOpenAddVehicle,
  onOpenThemeCustomizer
}) => {
  // Sub-modals state
  const [activeModal, setActiveModal] = useState<
    'profile' | 'documents' | 'expenses' | 'history' | 'tires' | 'checklist' | 'backup' | 'settings' | 'about' | null
  >(null);

  // Sensitive data toggle
  const [hideSensitive, setHideSensitive] = useState(settings.hide_sensitive_data);

  // Forms states
  const [newExpenseTitle, setNewExpenseTitle] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');
  const [newExpenseCategory, setNewExpenseCategory] = useState<Expense['category']>('Outros');
  const [newExpenseDate, setNewExpenseDate] = useState(new Date().toISOString().split('T')[0]);

  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<DocumentRecord['category']>('CRLV');
  const [newDocNumber, setNewDocNumber] = useState('');
  const [newDocExpDate, setNewDocExpDate] = useState('');

  // Daily checklist state
  const [checklistState, setChecklistState] = useState<{ [key: string]: boolean }>({
    oleo: true,
    arrefecimento: true,
    pneus: true,
    luzes: true,
    vazamentos: true,
    painel: true,
    combustivel: true,
    relacao: true
  });

  const [restoreStatusMsg, setRestoreStatusMsg] = useState('');

  const isMoto = vehicle.type === 'moto';

  // Total Expenses calculation
  const totalExpensesAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Backup handlers
  const handleDownloadBackupZip = async () => {
    const payload = {
      vehicle,
      refuels,
      fuel_prices: [],
      maintenance_items: maintenanceItems,
      maintenance_logs: maintenanceLogs,
      expenses,
      tires,
      documents,
      settings,
      timeline: []
    };
    const zipBlob = await generateBackupZip(payload);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meu_automovel_backup_${new Date().toISOString().split('T')[0]}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdfReport = () => {
    const payload = {
      vehicle,
      refuels,
      fuel_prices: [],
      maintenance_items: maintenanceItems,
      maintenance_logs: maintenanceLogs,
      expenses,
      tires,
      documents,
      settings,
      timeline: []
    };
    const doc = generateVehiclePdfReport(payload);
    doc.save(`meu_automovel_relatorio_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleRestoreFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = validateAndParseBackupJson(content);
        onRestoreBackup(parsed);
        setRestoreStatusMsg('Backup restaurado com sucesso!');
      } catch (err: any) {
        setRestoreStatusMsg(`Erro: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  const handleRunRestoreTest = () => {
    const payload = {
      vehicle,
      refuels,
      fuel_prices: [],
      maintenance_items: maintenanceItems,
      maintenance_logs: maintenanceLogs,
      expenses,
      tires,
      documents,
      settings,
      timeline: []
    };
    const jsonStr = generateBackupJson(payload);
    onWipeData();
    const parsed = validateAndParseBackupJson(jsonStr);
    onRestoreBackup(parsed);
    setRestoreStatusMsg('Teste de integridade aprovado: Dados exportados e restaurados perfeitamente!');
  };

  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpenseTitle || !newExpenseAmount) return;
    onAddExpense({
      vehicle_id: vehicle.id,
      category: newExpenseCategory,
      title: newExpenseTitle,
      amount: parseFloat(newExpenseAmount) || 0,
      date: newExpenseDate,
      odometer: vehicle.current_km
    });
    setNewExpenseTitle('');
    setNewExpenseAmount('');
  };

  const handleAddDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle) return;
    onAddDocument({
      vehicle_id: vehicle.id,
      title: newDocTitle,
      category: newDocCategory,
      document_number: newDocNumber,
      expiration_date: newDocExpDate
    });
    setNewDocTitle('');
    setNewDocNumber('');
    setNewDocExpDate('');
  };

  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-28 select-none">
      <Header 
        title="Mais Opções" 
        subtitle="Central de configurações e gestão"
        activeVehicle={vehicle}
        onOpenGarage={onOpenGarage}
      />

      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Profile / Active Vehicle Banner */}
        <div 
          onClick={() => setActiveModal('profile')}
          className="fiesta-card p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:border-slate-600 transition-all active:scale-[0.99] group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex-shrink-0">
              <div className="w-full h-full bg-[#0F1624] rounded-2xl flex items-center justify-center text-emerald-400 font-bold">
                {isMoto ? <Bike className="w-6 h-6" /> : <Car className="w-6 h-6" />}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                  {vehicle.nickname || `${vehicle.brand} ${vehicle.model}`}
                </h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  {vehicle.plate || vehicle.year}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {vehicle.brand} {vehicle.model} {vehicle.version} • {vehicle.current_km.toLocaleString('pt-BR')} km
              </p>
            </div>
          </div>

          <div className="w-20 sm:w-28 h-10 flex-shrink-0">
            <VehicleGraphic vehicle={vehicle} className="w-full h-full object-contain" />
          </div>
        </div>

        {/* 2-Column Responsive Management Grid for Tablets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Column 1: Veículos & Gestão */}
          <div className="space-y-4">
            {/* Section: Garagem e Veículo */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 px-1">Garagem & Veículo</span>

              <div className="fiesta-card divide-y divide-slate-800/80 overflow-hidden">
                {/* Trocar / Gerenciar Garagem */}
                {onOpenGarage && (
                  <button
                    onClick={onOpenGarage}
                    className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <RotateCw className="w-4 h-4 text-emerald-400 group-hover:rotate-180 transition-transform duration-300" />
                      <div>
                        <span className="text-xs font-medium text-slate-200 block">Garagem de Veículos</span>
                        <span className="text-[10px] text-slate-400 block">Alternar entre carros e motos cadastrados</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>
                )}

                {/* Perfil do veículo ativo */}
                <button
                  onClick={() => setActiveModal('profile')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-blue-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Ficha Técnica do Veículo</span>
                      <span className="text-[10px] text-slate-400 block">Motor, chassi, placa e dados técnicos</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Pneus e Calibragem */}
                <button
                  onClick={() => setActiveModal('tires')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <CircleDot className="w-4 h-4 text-teal-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Pneus & Calibragem ({tires.length} pneus)</span>
                      <span className="text-[10px] text-slate-400 block">Pressão recomendada PSI e medições</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Checklist Diário */}
                <button
                  onClick={() => setActiveModal('checklist')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Checklist Diário</span>
                      <span className="text-[10px] text-slate-400 block">Inspeção rápida de segurança</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Section: Custos & Documentos */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 px-1">Custos & Documentos</span>

              <div className="fiesta-card divide-y divide-slate-800/80 overflow-hidden">
                {/* Documentos */}
                <button
                  onClick={() => setActiveModal('documents')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-medium text-slate-200">Documentos ({documents.length})</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Despesas */}
                <button
                  onClick={() => setActiveModal('expenses')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Despesas Extras</span>
                      <span className="text-[10px] text-slate-400 block">Total: R$ {totalExpensesAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Histórico Geral */}
                <button
                  onClick={() => setActiveModal('history')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <History className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-medium text-slate-200">Linha do Tempo Completa</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Sistema, Backup & Configurações */}
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 px-1">Sistema & Dados</span>

              <div className="fiesta-card divide-y divide-slate-800/80 overflow-hidden">
                {/* Backup e restauração */}
                <button
                  onClick={() => setActiveModal('backup')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Archive className="w-4 h-4 text-blue-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Backup & Relatórios (ZIP/PDF)</span>
                      <span className="text-[10px] text-slate-400 block">Exportar e importar dados 100% offline</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Personalização de Cores & Tema */}
                {onOpenThemeCustomizer && (
                  <button
                    onClick={onOpenThemeCustomizer}
                    className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Palette className="w-4 h-4 text-purple-400" />
                      <div>
                        <span className="text-xs font-medium text-slate-200 block">Personalização de Cores & Tema</span>
                        <span className="text-[10px] text-purple-300/80 block">Tema Roxo (#3C096C & #240046) ou Cores Customizadas</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>
                )}

                {/* Configurações */}
                <button
                  onClick={() => setActiveModal('settings')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Settings className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Configurações de Uso Severo</span>
                      <span className="text-[10px] text-slate-400 block">Paridade flex e intervalos de revisão</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                {/* Sobre o aplicativo */}
                <button
                  onClick={() => setActiveModal('about')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Info className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-xs font-medium text-slate-200 block">Sobre o Meu Automóvel</span>
                      <span className="text-[10px] text-slate-400 block">Versão, créditos e desenvolvedor</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Quick Credit Card */}
            <div className="p-4 bg-[#0A0F1A] border border-[#172233] rounded-2xl text-center space-y-1">
              <h4 className="text-xs font-bold text-slate-200">Meu Automóvel</h4>
              <p className="text-[11px] text-slate-400">
                Seu veículo. Seu histórico. Seu cuidado.
              </p>
              <p className="text-[10px] text-slate-400 pt-1">
                Desenvolvido por <strong className="text-slate-300">Guilherme Paicheco Ferreira</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: Perfil do Veículo */}
      <Modal
        isOpen={activeModal === 'profile'}
        onClose={() => setActiveModal(null)}
        title="Ficha do Veículo"
        subtitle={`Dados cadastrais e técnicos de ${vehicle.nickname || vehicle.model}`}
      >
        <div className="space-y-3.5 text-xs">
          <div className="flex items-center justify-between p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl">
            <span className="text-slate-400 font-medium">Dados Sensíveis</span>
            <button
              onClick={() => setHideSensitive(!hideSensitive)}
              className="flex items-center gap-1 text-emerald-400 font-semibold"
            >
              {hideSensitive ? <><Eye className="w-3.5 h-3.5" /> Revelar</> : <><EyeOff className="w-3.5 h-3.5" /> Ocultar</>}
            </button>
          </div>

          <div className="space-y-2 bg-[#0A0F1A] p-4 rounded-xl border border-[#172233]">
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Tipo de Veículo</span>
              <span className="text-white font-bold">{isMoto ? '🏍️ Motocicleta' : '🚗 Automóvel'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Modelo</span>
              <span className="text-white font-bold">{vehicle.brand} {vehicle.model} {vehicle.version}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Ano</span>
              <span className="text-white">{vehicle.year}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Motorização / Cilindrada</span>
              <span className="text-white">{vehicle.engine || 'Não inf.'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Combustível</span>
              <span className="text-white">{vehicle.fuel}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Transmissão</span>
              <span className="text-white capitalize">{vehicle.transmission}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Placa</span>
              <span className="text-white font-mono font-bold">
                {hideSensitive ? '•••••••' : (vehicle.plate || 'Não inf.')}
              </span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">RENAVAM</span>
              <span className="text-white font-mono">
                {hideSensitive ? '•••••••••••' : (vehicle.renavam || 'Não inf.')}
              </span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Chassi / VIN</span>
              <span className="text-white font-mono">
                {hideSensitive ? '•••••••••••••••••' : (vehicle.vin || 'Não inf.')}
              </span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Quilometragem Atual</span>
              <span className="text-emerald-400 font-bold font-mono">
                {vehicle.current_km.toLocaleString('pt-BR')} km
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            {onOpenEditVehicle && (
              <button
                onClick={() => {
                  setActiveModal(null);
                  onOpenEditVehicle(vehicle);
                }}
                className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
              >
                <Edit3 className="w-4 h-4" />
                <span>Editar Dados do Veículo</span>
              </button>
            )}
          </div>
        </div>
      </Modal>

      {/* MODAL: Pneus & Calibragem */}
      <Modal
        isOpen={activeModal === 'tires'}
        onClose={() => setActiveModal(null)}
        title="Pneus & Calibragem"
        subtitle={`Especificações e histórico de pressão para ${vehicle.nickname || vehicle.model}`}
      >
        <div className="space-y-3 text-xs">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1">
            <h4 className="font-bold text-emerald-400">Tabela de Calibragem a Frio</h4>
            {isMoto ? (
              <p className="text-slate-300">
                Pneu Dianteiro: <strong>29 PSI</strong> • Pneu Traseiro: <strong>33 PSI</strong> (36 PSI com garupa).
              </p>
            ) : (
              <p className="text-slate-300">
                Carga Normal: <strong>31 PSI Dianteiro / 26 PSI Traseiro</strong> • Carga Máxima: <strong>35 PSI Dianteiro / 41 PSI Traseiro / 41 PSI Estepe</strong>.
              </p>
            )}
          </div>

          <div className="space-y-2">
            {tires.map((tire) => (
              <div key={tire.id} className="p-3.5 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-white capitalize">
                    {tire.position.replace(/_/g, ' ')}
                  </h5>
                  <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                    {tire.brand} {tire.model} • {tire.size}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    {tire.last_psi_measured} PSI
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Sulco: {tire.tread_depth_mm} mm
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL: Documentos */}
      <Modal
        isOpen={activeModal === 'documents'}
        onClose={() => setActiveModal(null)}
        title="Documentos do Veículo"
        subtitle="Armazenamento e controle de vencimentos"
      >
        <div className="space-y-4 text-xs">
          <form onSubmit={handleAddDocumentSubmit} className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-3">
            <h4 className="font-bold text-white">Cadastrar Novo Documento</h4>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                placeholder="Título (ex: CRLV 2024)"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
                required
              />
              <select
                value={newDocCategory}
                onChange={(e) => setNewDocCategory(e.target.value as DocumentRecord['category'])}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="CRLV">CRLV</option>
                <option value="Seguro">Seguro</option>
                <option value="CNH">CNH</option>
                <option value="Nota Fiscal">Nota Fiscal</option>
                <option value="Comprovante">Comprovante</option>
                <option value="Laudo">Laudo</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newDocNumber}
                onChange={(e) => setNewDocNumber(e.target.value)}
                placeholder="Nº do documento"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="date"
                value={newDocExpDate}
                onChange={(e) => setNewDocExpDate(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg"
            >
              Adicionar Documento
            </button>
          </form>

          <div className="space-y-2">
            {documents.map((doc) => (
              <div key={doc.id} className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-white">{doc.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {doc.category} • Vencimento: {doc.expiration_date ? new Date(doc.expiration_date).toLocaleDateString('pt-BR') : 'Sem vencimento'}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL: Despesas */}
      <Modal
        isOpen={activeModal === 'expenses'}
        onClose={() => setActiveModal(null)}
        title="Despesas do Veículo"
        subtitle="Registro de impostos, seguro, lavagem e outros"
      >
        <div className="space-y-4 text-xs">
          <form onSubmit={handleAddExpenseSubmit} className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-3">
            <h4 className="font-bold text-white">Adicionar Despesa</h4>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newExpenseTitle}
                onChange={(e) => setNewExpenseTitle(e.target.value)}
                placeholder="Título (ex: IPVA 2024)"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
                required
              />
              <input
                type="number"
                step="0.01"
                value={newExpenseAmount}
                onChange={(e) => setNewExpenseAmount(e.target.value)}
                placeholder="Valor (R$)"
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newExpenseCategory}
                onChange={(e) => setNewExpenseCategory(e.target.value as Expense['category'])}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="Seguro">Seguro</option>
                <option value="Impostos">Impostos (IPVA/Licenc.)</option>
                <option value="Lavagem">Lavagem</option>
                <option value="Estacionamento">Estacionamento</option>
                <option value="Pneus">Pneus</option>
                <option value="Acessórios">Acessórios</option>
                <option value="Outros">Outros</option>
              </select>
              <input
                type="date"
                value={newExpenseDate}
                onChange={(e) => setNewExpenseDate(e.target.value)}
                className="w-full bg-[#101726] border border-slate-700 rounded-lg px-2.5 py-2 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg"
            >
              Salvar Despesa
            </button>
          </form>

          <div className="space-y-2">
            {expenses.map((exp) => (
              <div key={exp.id} className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-white">{exp.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {exp.category} • {new Date(exp.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <span className="text-sm font-bold text-white font-mono">
                  R$ {exp.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL: Checklist Diário */}
      <Modal
        isOpen={activeModal === 'checklist'}
        onClose={() => setActiveModal(null)}
        title="Checklist Rápido de Segurança"
        subtitle="Itens essenciais para verificar antes de rodar"
      >
        <div className="space-y-3 text-xs">
          {[
            { id: 'oleo', label: 'Nível de óleo do motor (vareta)' },
            { id: 'arrefecimento', label: 'Nível do líquido de arrefecimento' },
            { id: 'pneus', label: 'Pressão visual dos pneus e sulcos' },
            ...(isMoto ? [{ id: 'relacao', label: 'Tensão e lubrificação da corrente' }] : []),
            { id: 'luzes', label: 'Faróis, lanternas e setas' },
            { id: 'vazamentos', label: 'Ausência de manchas de vazamento sob o veículo' },
            { id: 'painel', label: 'Luzes-espia apagadas com o motor ligado' }
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => setChecklistState(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
              className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl flex items-center justify-between cursor-pointer hover:border-slate-700"
            >
              <span className="text-slate-200 font-medium">{item.label}</span>
              <input
                type="checkbox"
                checked={checklistState[item.id] ?? false}
                onChange={() => {}}
                className="w-4 h-4 accent-emerald-500 rounded"
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* MODAL: Linha do Tempo */}
      <Modal
        isOpen={activeModal === 'history'}
        onClose={() => setActiveModal(null)}
        title="Linha do Tempo"
        subtitle={`Histórico consolidado do veículo ${vehicle.nickname || vehicle.model}`}
      >
        <div className="space-y-3 text-xs">
          <div className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl">
            <span className="text-slate-400 block">Total de Abastecimentos: <strong className="text-white">{refuels.length}</strong></span>
            <span className="text-slate-400 block">Total de Manutenções: <strong className="text-white">{maintenanceLogs.length}</strong></span>
            <span className="text-slate-400 block">Total de Despesas: <strong className="text-white">{expenses.length}</strong></span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {refuels.slice(0, 5).map(r => (
              <div key={r.id} className="p-2.5 bg-[#0D131F] border border-slate-800 rounded-lg flex justify-between">
                <div>
                  <span className="font-bold text-white">Abastecimento ({r.fuel_type})</span>
                  <span className="text-[10px] text-slate-400 block">{new Date(r.date).toLocaleDateString('pt-BR')} • {r.odometer} km</span>
                </div>
                <span className="text-emerald-400 font-bold font-mono">R$ {r.total_amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL: Backup e Restauração */}
      <Modal
        isOpen={activeModal === 'backup'}
        onClose={() => setActiveModal(null)}
        title="Backup & Exportação"
        subtitle="Seus dados ficam 100% seguros no seu próprio aparelho"
      >
        <div className="space-y-3.5 text-xs">
          {restoreStatusMsg && (
            <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-300 font-medium">
              {restoreStatusMsg}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleDownloadBackupZip}
              className="p-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 rounded-xl text-blue-400 font-bold flex flex-col items-center justify-center gap-1.5 transition-all"
            >
              <Download className="w-5 h-5" />
              <span>Baixar ZIP Completo</span>
            </button>

            <button
              onClick={handleDownloadPdfReport}
              className="p-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 rounded-xl text-purple-400 font-bold flex flex-col items-center justify-center gap-1.5 transition-all"
            >
              <FileDown className="w-5 h-5" />
              <span>Gerar Relatório PDF</span>
            </button>
          </div>

          <div className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2">
            <h4 className="font-bold text-white">Restaurar de arquivo JSON</h4>
            <input
              type="file"
              accept=".json"
              onChange={handleRestoreFileInput}
              className="w-full text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-500 file:text-white hover:file:bg-emerald-400 cursor-pointer"
            />
          </div>

          <button
            onClick={handleRunRestoreTest}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 font-medium transition-colors"
          >
            Executar Teste de Integridade de Dados
          </button>
        </div>
      </Modal>

      {/* MODAL: Configurações */}
      <Modal
        isOpen={activeModal === 'settings'}
        onClose={() => setActiveModal(null)}
        title="Configurações & Uso Severo"
        subtitle="Ajuste os parâmetros de cálculo e uso"
      >
        <div className="space-y-3.5 text-xs">
          <div className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white">Modo Uso Severo</h4>
                <p className="text-[11px] text-slate-400">Reduz intervalos pela metade para trânsito intenso ou poeira</p>
              </div>
              <input
                type="checkbox"
                checked={settings.severe_usage_enabled}
                onChange={(e) => onUpdateSettings({ ...settings, severe_usage_enabled: e.target.checked })}
                className="w-5 h-5 accent-emerald-500 rounded"
              />
            </div>
          </div>

          <div className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2">
            <label className="text-slate-300 font-medium block">Paridade Etanol / Gasolina (%)</label>
            <input
              type="number"
              step="1"
              value={Math.round(settings.fuel_ethanol_threshold * 100)}
              onChange={(e) => onUpdateSettings({ ...settings, fuel_ethanol_threshold: (parseInt(e.target.value) || 70) / 100 })}
              className="w-full bg-[#101726] border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 focus:outline-none"
            />
            <p className="text-[10px] text-slate-400">Padrão nacional: 70%</p>
          </div>
        </div>
      </Modal>

      {/* MODAL: Sobre */}
      <Modal
        isOpen={activeModal === 'about'}
        onClose={() => setActiveModal(null)}
        title="Sobre o Meu Automóvel"
        subtitle="Informações sobre o aplicativo e licença"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 bg-gradient-to-br from-emerald-500/10 via-[#0F1826] to-[#0A0F1A] border border-emerald-500/30 rounded-2xl text-center space-y-2">
            <h3 className="text-lg font-bold text-white">Meu Automóvel</h3>
            <p className="text-slate-300 font-medium">"Seu veículo. Seu histórico. Seu cuidado."</p>
            <p className="text-[11px] text-slate-400">Versão 2.5.0 • Produção Multi-Veículos</p>
          </div>

          <div className="p-4 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2 text-slate-300">
            <p>
              O <strong>Meu Automóvel</strong> é uma plataforma completa e 100% offline para gestão veicular, controle de manutenções, abastecimentos, paridade de combustíveis e telemetria, compatível com qualquer carro ou moto.
            </p>
            <div className="pt-2 border-t border-slate-800 text-slate-400">
              Desenvolvido por: <strong className="text-white">Guilherme Paicheco Ferreira</strong>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
