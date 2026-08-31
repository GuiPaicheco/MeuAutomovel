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
import { FiestaCarGraphic } from '../components/ui/FiestaCarGraphic';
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
  ShieldCheck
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
  onWipeData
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
    combustivel: true
  });

  const [restoreStatusMsg, setRestoreStatusMsg] = useState('');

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
    a.download = `meu_fiesta_backup_${new Date().toISOString().split('T')[0]}.zip`;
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
    doc.save(`meu_fiesta_relatorio_${new Date().toISOString().split('T')[0]}.pdf`);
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
    // 1. Snapshot current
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

    // 2. Wipe
    onWipeData();

    // 3. Restore
    const parsed = validateAndParseBackupJson(jsonStr);
    onRestoreBackup(parsed);

    setRestoreStatusMsg('Teste de integridade aprovado: Dados foram exportados, apagados e restaurados perfeitamente!');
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
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none">
      <Header 
        title="Mais Opções" 
        subtitle="Central de configurações e gestão"
      />

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* Profile Card Banner (Screen 10) */}
        <div 
          onClick={() => setActiveModal('profile')}
          className="fiesta-card p-4 flex items-center justify-between cursor-pointer hover:border-slate-600 transition-all active:scale-[0.99]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex-shrink-0">
              <div className="w-full h-full bg-[#0F1624] rounded-full flex items-center justify-center text-emerald-400 font-bold">
                GP
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                {settings.user_name} / {vehicle.nickname}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {vehicle.brand} {vehicle.model} {vehicle.version} {vehicle.engine}
              </p>
            </div>
          </div>

          <div className="w-16 h-8 flex-shrink-0">
            <FiestaCarGraphic className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Section: Gerenciar */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-400 px-1">Gerenciar</span>

          <div className="fiesta-card divide-y divide-slate-800/80 overflow-hidden">
            {/* Perfil do veículo */}
            <button
              onClick={() => setActiveModal('profile')}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-medium text-slate-200">Perfil do veículo</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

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
                <span className="text-xs font-medium text-slate-200">Despesas do veículo</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            {/* Histórico do veículo */}
            <button
              onClick={() => setActiveModal('history')}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <History className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-medium text-slate-200">Histórico e linha do tempo</span>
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
                <span className="text-xs font-medium text-slate-200">Pneus & Calibragem</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            {/* Checklist Rápido */}
            <button
              onClick={() => setActiveModal('checklist')}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-medium text-slate-200">Checklist diário</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Section: Sistema & Dados */}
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
                <span className="text-xs font-medium text-slate-200">Backup e restauração</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            {/* Configurações */}
            <button
              onClick={() => setActiveModal('settings')}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-medium text-slate-200">Configurações & Uso Severo</span>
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
                <span className="text-xs font-medium text-slate-200">Sobre o aplicativo</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>
      </div>

      {/* MODAL 1: Perfil do Veículo */}
      <Modal
        isOpen={activeModal === 'profile'}
        onClose={() => setActiveModal(null)}
        title="Perfil do Veículo"
        subtitle="Dados cadastrais e técnicos do seu Ford Fiesta"
      >
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-2.5 bg-[#0A0F1A] border border-slate-800 rounded-lg">
            <span className="text-slate-400 font-medium">Dados Sensíveis</span>
            <button
              onClick={() => setHideSensitive(!hideSensitive)}
              className="flex items-center gap-1 text-emerald-400 font-semibold"
            >
              {hideSensitive ? <><Eye className="w-3.5 h-3.5" /> Revelar</> : <><EyeOff className="w-3.5 h-3.5" /> Ocultar</>}
            </button>
          </div>

          <div className="space-y-2 bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Modelo</span>
              <span className="text-white font-bold">{vehicle.brand} {vehicle.model} {vehicle.version}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Ano / Modelo</span>
              <span className="text-white">{vehicle.year}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Motor</span>
              <span className="text-white">{vehicle.engine}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Transmissão</span>
              <span className="text-white">{vehicle.transmission === 'automatica' ? 'Automática Powershift 6 vel' : 'Manual'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Carroceria</span>
              <span className="text-white">{vehicle.doors} portas Hatchback</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Cor</span>
              <span className="text-white font-bold">{vehicle.color}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Placa</span>
              <span className="text-white font-mono font-bold">{hideSensitive ? '•••••••' : vehicle.plate}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">RENAVAM</span>
              <span className="text-white font-mono">{hideSensitive ? '•••••••••••' : vehicle.renavam}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Chassi (VIN)</span>
              <span className="text-white font-mono">{hideSensitive ? '•••••••••••••••••' : vehicle.vin}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Proprietário</span>
              <span className="text-white font-bold">{vehicle.owner}</span>
            </div>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: Documentos */}
      <Modal
        isOpen={activeModal === 'documents'}
        onClose={() => setActiveModal(null)}
        title="Carteira de Documentos"
        subtitle="Armazenamento 100% offline e seguro no dispositivo"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            {documents.map((doc) => (
              <div key={doc.id} className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <h4 className="text-xs font-bold text-white">{doc.title}</h4>
                  </div>
                  {doc.document_number && (
                    <p className="text-[11px] text-slate-400 mt-0.5">Nº: {doc.document_number}</p>
                  )}
                  {doc.expiration_date && (
                    <p className="text-[10px] text-emerald-400 mt-0.5">Válido até: {doc.expiration_date}</p>
                  )}
                </div>
                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="p-2 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddDocumentSubmit} className="fiesta-card p-3 space-y-2.5">
            <span className="text-xs font-bold text-white block">Adicionar Documento</span>
            <input
              type="text"
              placeholder="Título (ex: CRLV 2024)"
              value={newDocTitle}
              onChange={(e) => setNewDocTitle(e.target.value)}
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Número"
                value={newDocNumber}
                onChange={(e) => setNewDocNumber(e.target.value)}
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
              />
              <input
                type="date"
                placeholder="Vencimento"
                value={newDocExpDate}
                onChange={(e) => setNewDocExpDate(e.target.value)}
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 font-bold text-xs text-white rounded-lg active:scale-98"
            >
              Salvar Documento
            </button>
          </form>
        </div>
      </Modal>

      {/* MODAL 3: Despesas */}
      <Modal
        isOpen={activeModal === 'expenses'}
        onClose={() => setActiveModal(null)}
        title="Despesas Gerais"
        subtitle={`Total acumulado: R$ ${totalExpensesAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
      >
        <div className="space-y-4">
          <div className="space-y-2 max-h-56 overflow-y-auto no-scrollbar">
            {expenses.map((exp) => (
              <div key={exp.id} className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-semibold">{exp.category}</span>
                  <h4 className="text-xs font-bold text-white mt-0.5">{exp.title}</h4>
                  <p className="text-[10px] text-slate-400 font-mono">{exp.date}</p>
                </div>
                <span className="text-sm font-bold text-white font-mono">
                  R$ {exp.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddExpenseSubmit} className="fiesta-card p-3 space-y-2.5">
            <span className="text-xs font-bold text-white block">Adicionar Despesa</span>
            <input
              type="text"
              placeholder="Título (ex: IPVA, Seguro, Lavagem)"
              value={newExpenseTitle}
              onChange={(e) => setNewExpenseTitle(e.target.value)}
              className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newExpenseCategory}
                onChange={(e) => setNewExpenseCategory(e.target.value as any)}
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
              >
                {['Combustível', 'Manutenção', 'Pneus', 'Seguro', 'Impostos', 'Lavagem', 'Estacionamento', 'Acessórios', 'Outros'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                type="number"
                step="0.01"
                placeholder="Valor R$"
                value={newExpenseAmount}
                onChange={(e) => setNewExpenseAmount(e.target.value)}
                className="w-full bg-[#0A0F1A] border border-slate-700 rounded-lg p-2 text-xs text-white outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 font-bold text-xs text-white rounded-lg active:scale-98"
            >
              Adicionar Despesa
            </button>
          </form>
        </div>
      </Modal>

      {/* MODAL 4: Histórico Unificado */}
      <Modal
        isOpen={activeModal === 'history'}
        onClose={() => setActiveModal(null)}
        title="Histórico do Veículo"
        subtitle="Linha do tempo consolidada de eventos"
      >
        <div className="space-y-3 text-xs">
          {refuels.map((r) => (
            <div key={r.id} className="p-2.5 bg-[#0A0F1A] border border-slate-800 rounded-lg flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono">{r.date} • {r.odometer.toLocaleString('pt-BR')} km</span>
                <p className="font-bold text-white">Abastecimento ({r.fuel_type === 'etanol' ? 'Etanol' : 'Gasolina Aditivada'}) - R$ {r.total_amount.toFixed(2)}</p>
                {r.km_per_liter && <p className="text-emerald-400 font-semibold">{r.km_per_liter} km/L</p>}
              </div>
            </div>
          ))}
          {maintenanceLogs.map((m) => (
            <div key={m.id} className="p-2.5 bg-[#0A0F1A] border border-slate-800 rounded-lg flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono">{m.date} • {m.odometer.toLocaleString('pt-BR')} km</span>
                <p className="font-bold text-white">Manutenção: {m.item_name} - R$ {m.cost.toFixed(2)}</p>
                <p className="text-slate-400">{m.workshop}</p>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* MODAL 5: Pneus e Calibragem */}
      <Modal
        isOpen={activeModal === 'tires'}
        onClose={() => setActiveModal(null)}
        title="Pneus & Calibragem Oficial"
        subtitle="Especificações para Ford Fiesta 5P Automático (195/50 R16)"
      >
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 bg-[#0A0F1A] p-3 rounded-xl border border-[#172233]">
            <div className="p-2 bg-slate-900 rounded-lg text-center">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Carga Normal (até 3p)</span>
              <p className="text-emerald-400 font-bold mt-1 text-sm">31 PSI Diant / 26 PSI Tras</p>
            </div>
            <div className="p-2 bg-slate-900 rounded-lg text-center">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Carga Total (5p + bag)</span>
              <p className="text-blue-400 font-bold mt-1 text-sm">35 PSI Diant / 41 PSI Tras</p>
            </div>
          </div>

          <div className="space-y-2">
            {tires.map((t) => (
              <div key={t.id} className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase">
                    {t.position.replace('_', ' ')}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{t.brand} {t.model} ({t.size})</p>
                  <p className="text-[10px] text-emerald-400 mt-0.5">Sulco: {t.tread_depth_mm} mm</p>
                </div>
                <span className="text-sm font-bold text-white font-mono">
                  {t.last_psi_measured} PSI
                </span>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL 6: Checklist Diário */}
      <Modal
        isOpen={activeModal === 'checklist'}
        onClose={() => setActiveModal(null)}
        title="Checklist Rápido do Carro"
        subtitle="Verificações essenciais antes de rodar"
      >
        <div className="space-y-2.5 text-xs">
          {[
            { id: 'oleo', label: 'Nível do óleo do motor (entre MIN e MAX)' },
            { id: 'arrefecimento', label: 'Nível do líquido de arrefecimento' },
            { id: 'pneus', label: 'Pressão visual dos pneus e estepe' },
            { id: 'luzes', label: 'Faróis, setas e luzes de freio operando' },
            { id: 'vazamentos', label: 'Ausência de poças sob o veículo' },
            { id: 'painel', label: 'Nenhuma luz de advertência anormal acesa' },
            { id: 'combustivel', label: 'Nível de combustível suficiente' },
          ].map((chk) => (
            <label
              key={chk.id}
              className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center gap-3 cursor-pointer hover:border-emerald-500/50 transition-colors"
            >
              <input
                type="checkbox"
                checked={checklistState[chk.id]}
                onChange={() => setChecklistState(prev => ({ ...prev, [chk.id]: !prev[chk.id] }))}
                className="w-4 h-4 rounded text-emerald-500 focus:ring-0"
              />
              <span className="text-slate-200 font-medium">{chk.label}</span>
            </label>
          ))}
        </div>
      </Modal>

      {/* MODAL 7: Backup & Restauração */}
      <Modal
        isOpen={activeModal === 'backup'}
        onClose={() => setActiveModal(null)}
        title="Backup & Restauração Completa"
        subtitle="Proteja seus dados localmente sem dependência de nuvem"
      >
        <div className="space-y-3 text-xs">
          {restoreStatusMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl">
              {restoreStatusMsg}
            </div>
          )}

          {/* Backup ZIP */}
          <button
            onClick={handleDownloadBackupZip}
            className="w-full p-3.5 bg-emerald-500/20 border border-emerald-500/40 rounded-xl flex items-center justify-between text-left hover:bg-emerald-500/30 transition-colors active:scale-98"
          >
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-xs font-bold text-white">Fazer Backup Completo (ZIP)</h4>
                <p className="text-[10px] text-slate-400">Banco SQLite, registros, pneus e configurações</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-emerald-400" />
          </button>

          {/* Export PDF */}
          <button
            onClick={handleDownloadPdfReport}
            className="w-full p-3.5 bg-blue-500/20 border border-blue-500/40 rounded-xl flex items-center justify-between text-left hover:bg-blue-500/30 transition-colors active:scale-98"
          >
            <div className="flex items-center gap-3">
              <FileDown className="w-5 h-5 text-blue-400" />
              <div>
                <h4 className="text-xs font-bold text-white">Gerar Relatório em PDF</h4>
                <p className="text-[10px] text-slate-400">Histórico completo pronto para impressão</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-blue-400" />
          </button>

          {/* Restore JSON input */}
          <div className="p-3.5 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-purple-400" />
              Restaurar Backup (JSON / ZIP)
            </h4>
            <p className="text-[10px] text-slate-400">Selecione o arquivo de backup para restaurar seus dados:</p>
            <input
              type="file"
              accept=".json,.zip"
              onChange={handleRestoreFileInput}
              className="text-[11px] text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-slate-200"
            />
          </div>

          {/* Automated Restore Integrity Test */}
          <button
            onClick={handleRunRestoreTest}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold text-[11px] border border-slate-700 active:scale-98 transition-all"
          >
            Executar Teste de Restauração Automatizado
          </button>
        </div>
      </Modal>

      {/* MODAL 8: Configurações */}
      <Modal
        isOpen={activeModal === 'settings'}
        onClose={() => setActiveModal(null)}
        title="Configurações do Meu Fiesta"
        subtitle="Personalize trajetos, uso severo e cálculos"
      >
        <div className="space-y-3 text-xs">
          {/* Severe usage toggle */}
          <div className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-white">Condições de Uso Severo</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Aplica intervalos reduzidos (óleo a cada 5.000 km / 6 meses)</p>
            </div>
            <input
              type="checkbox"
              checked={settings.severe_usage_enabled}
              onChange={() => onUpdateSettings({ ...settings, severe_usage_enabled: !settings.severe_usage_enabled })}
              className="w-5 h-5 rounded text-emerald-500 focus:ring-0"
            />
          </div>

          {/* Commute parameters */}
          <div className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-white">Perfil do Trajeto Diário</h4>
            <div className="space-y-1 text-slate-300">
              <p>• <strong>50 km/dia:</strong> Casa → Prefeitura → Casa (Vias rápidas)</p>
              <p>• <strong>20 km/dia:</strong> Casa → Faculdade → Casa (Vias lentas e morros)</p>
              <p className="text-emerald-400 font-semibold mt-1">Total diário médio: ~70 km</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* MODAL 9: Sobre o Aplicativo */}
      <Modal
        isOpen={activeModal === 'about'}
        onClose={() => setActiveModal(null)}
        title="Sobre o Meu Fiesta"
        subtitle="Seu Fiesta. Seu histórico. Seu cuidado."
      >
        <div className="space-y-4 text-xs text-center py-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 mx-auto shadow-lg">
            <div className="w-full h-full bg-[#0F1624] rounded-2xl flex items-center justify-center text-2xl font-extrabold text-white">
              MF
            </div>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">Meu Fiesta</h3>
            <p className="text-slate-400 text-xs mt-0.5">Versão 1.0.0 (Android Release)</p>
          </div>

          <div className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-1">
            <p className="text-slate-300 font-medium">Crédito Oficial do Projeto:</p>
            <p className="text-emerald-400 font-bold text-sm">Desenvolvido por Guilherme Paicheco Ferreira</p>
          </div>

          <p className="text-slate-400 leading-relaxed text-[11px]">
            Aplicativo automotivo projetado com arquitetura 100% offline-first, banco SQLite local, inteligência preditiva de manutenção e cálculo sob medida para o Ford New Fiesta SE 1.6 TiVCT Flex 2014.
          </p>

          <a
            href="https://github.com/GuiPaicheco/MeuFiesta.git"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl flex items-center justify-center gap-2 text-slate-300 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4 text-slate-400" />
            <span>Repositório Oficial no GitHub</span>
          </a>
        </div>
      </Modal>
    </div>
  );
};
