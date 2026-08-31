import JSZip from 'jszip';
import { jsPDF } from 'jspdf';
import { 
  Vehicle, 
  Refuel, 
  FuelPrice, 
  MaintenanceItem, 
  MaintenanceLog, 
  Expense, 
  TireRecord, 
  DocumentRecord, 
  AppSettings, 
  VehicleTimelineEvent 
} from './types';

export interface AppBackupPayload {
  version: string;
  exported_at: string;
  app_name: string;
  author: string;
  data: {
    vehicle: Vehicle | null;
    refuels: Refuel[];
    fuel_prices: FuelPrice[];
    maintenance_items: MaintenanceItem[];
    maintenance_logs: MaintenanceLog[];
    expenses: Expense[];
    tires: TireRecord[];
    documents: DocumentRecord[];
    settings: AppSettings;
    timeline: VehicleTimelineEvent[];
  };
}

export function generateBackupJson(payload: AppBackupPayload['data']): string {
  const fullBackup: AppBackupPayload = {
    version: '1.0.0',
    exported_at: new Date().toISOString(),
    app_name: 'Meu Fiesta',
    author: 'Guilherme Paicheco Ferreira',
    data: payload
  };
  return JSON.stringify(fullBackup, null, 2);
}

export async function generateBackupZip(payload: AppBackupPayload['data']): Promise<Blob> {
  const zip = new JSZip();
  const jsonContent = generateBackupJson(payload);
  
  zip.file('meu_fiesta_backup.json', jsonContent);
  
  // Add CSVs inside zip for convenient inspection
  zip.file('abastecimentos.csv', exportRefuelsCsv(payload.refuels));
  zip.file('manutencoes.csv', exportMaintenanceCsv(payload.maintenance_logs));
  zip.file('despesas.csv', exportExpensesCsv(payload.expenses));

  // Add metadata info
  zip.file('README_BACKUP.txt', 
    `MEU FIESTA - BACKUP DO VEÍCULO\n` +
    `Data do Backup: ${new Date().toLocaleString('pt-BR')}\n` +
    `Veículo: ${payload.vehicle?.brand || 'Ford'} ${payload.vehicle?.model || 'Fiesta'} ${payload.vehicle?.version || 'SE'} (${payload.vehicle?.year || '2014'})\n` +
    `Proprietário: ${payload.vehicle?.owner || 'Guilherme'}\n` +
    `Quilometragem: ${payload.vehicle?.current_km?.toLocaleString('pt-BR') || '0'} km\n` +
    `Créditos: Desenvolvido por Guilherme Paicheco Ferreira\n`
  );

  return await zip.generateAsync({ type: 'blob' });
}

export function validateAndParseBackupJson(jsonString: string): AppBackupPayload['data'] {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Formato de arquivo JSON inválido.');
    }

    const data = parsed.data || parsed;
    if (!data.vehicle && !Array.isArray(data.refuels) && !Array.isArray(data.maintenance_logs)) {
      throw new Error('O arquivo não contém dados válidos do Meu Fiesta.');
    }

    return {
      vehicle: data.vehicle || null,
      refuels: Array.isArray(data.refuels) ? data.refuels : [],
      fuel_prices: Array.isArray(data.fuel_prices) ? data.fuel_prices : [],
      maintenance_items: Array.isArray(data.maintenance_items) ? data.maintenance_items : [],
      maintenance_logs: Array.isArray(data.maintenance_logs) ? data.maintenance_logs : [],
      expenses: Array.isArray(data.expenses) ? data.expenses : [],
      tires: Array.isArray(data.tires) ? data.tires : [],
      documents: Array.isArray(data.documents) ? data.documents : [],
      settings: data.settings || {
        severe_usage_enabled: false,
        fuel_ethanol_threshold: 0.70,
        commute_highway_km_day: 50,
        commute_hills_km_day: 20,
        hide_sensitive_data: false,
        theme: 'dark',
        notifications_enabled: true,
        user_name: 'Guilherme',
        onboarding_completed: true,
      },
      timeline: Array.isArray(data.timeline) ? data.timeline : []
    };
  } catch (err: any) {
    throw new Error(`Falha ao restaurar backup: ${err.message}`);
  }
}

export function exportRefuelsCsv(refuels: Refuel[]): string {
  const headers = ['Data', 'Combustível', 'Litros', 'Preço/Litro (R$)', 'Total (R$)', 'Hodômetro (km)', 'Consumo (km/L)', 'Custo/km (R$)', 'Posto', 'Observações'];
  const rows = refuels.map(r => [
    r.date,
    r.fuel_type === 'etanol' ? 'Etanol' : r.fuel_type === 'gasolina_aditivada' ? 'Gasolina Aditivada' : 'Gasolina Comum',
    r.liters.toFixed(2),
    r.price_per_liter.toFixed(2),
    r.total_amount.toFixed(2),
    r.odometer,
    r.km_per_liter ? r.km_per_liter.toFixed(2) : '-',
    r.cost_per_km ? r.cost_per_km.toFixed(2) : '-',
    `"${(r.gas_station || '').replace(/"/g, '""')}"`,
    `"${(r.notes || '').replace(/"/g, '""')}"`
  ]);

  return [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
}

export function exportMaintenanceCsv(logs: MaintenanceLog[]): string {
  const headers = ['Data', 'Item / Serviço', 'Hodômetro (km)', 'Custo (R$)', 'Oficina', 'Peças / Detalhes', 'Observações'];
  const rows = logs.map(l => [
    l.date,
    `"${l.item_name.replace(/"/g, '""')}"`,
    l.odometer,
    l.cost.toFixed(2),
    `"${(l.workshop || '').replace(/"/g, '""')}"`,
    `"${(l.parts || '').replace(/"/g, '""')}"`,
    `"${(l.notes || '').replace(/"/g, '""')}"`
  ]);

  return [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
}

export function exportExpensesCsv(expenses: Expense[]): string {
  const headers = ['Data', 'Categoria', 'Título', 'Valor (R$)', 'Hodômetro (km)', 'Observações'];
  const rows = expenses.map(e => [
    e.date,
    e.category,
    `"${e.title.replace(/"/g, '""')}"`,
    e.amount.toFixed(2),
    e.odometer || '-',
    `"${(e.notes || '').replace(/"/g, '""')}"`
  ]);

  return [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
}

export function generateVehiclePdfReport(payload: AppBackupPayload['data']): jsPDF {
  const doc = new jsPDF();
  const v = payload.vehicle;

  // Header styling
  doc.setFillColor(15, 23, 42); // #0F172A
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('Meu Fiesta - Relatório do Veículo', 14, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Seu Fiesta. Seu histórico. Seu cuidado. • Desenvolvido por Guilherme Paicheco Ferreira', 14, 30);

  let y = 50;

  // Vehicle summary
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Informações do Veículo', 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const vehInfo = [
    `Modelo: ${v?.brand || 'Ford'} ${v?.model || 'Fiesta'} ${v?.version || 'SE'} ${v?.year || '2014'}`,
    `Motor: ${v?.engine || '1.6 TiVCT Flex'} | Câmbio: ${v?.transmission === 'automatica' ? 'Automático (Powershift 6 vel)' : 'Manual'} | Carroceria: ${v?.doors || 5} Portas | Cor: ${v?.color || 'Preta'}`,
    `Placa: ${v?.plate || 'BRA2E19'} | RENAVAM: ${v?.renavam || '00987654321'} | Chassi (VIN): ${v?.vin || '9BFBS55A0EB123456'}`,
    `Quilometragem Atual: ${v?.current_km?.toLocaleString('pt-BR') || '82.560'} km | Data de Compra: ${v?.purchase_date || '15/01/2020'}`,
    `Proprietário: ${v?.owner || 'Guilherme Paicheco Ferreira'}`
  ];

  vehInfo.forEach(line => {
    doc.text(line, 14, y);
    y += 6;
  });

  y += 6;
  // Refuels summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('2. Resumo de Combustível e Consumo', 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const totalRefuelsCost = payload.refuels.reduce((acc, r) => acc + r.total_amount, 0);
  const totalLiters = payload.refuels.reduce((acc, r) => acc + r.liters, 0);
  doc.text(`Total de Abastecimentos: ${payload.refuels.length} | Litros Totais: ${totalLiters.toFixed(1)} L | Gasto Total: R$ ${totalRefuelsCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 14, y);
  y += 10;

  // Maintenance summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('3. Histórico de Manutenções Recentes', 14, y);
  y += 8;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  if (payload.maintenance_logs.length === 0) {
    doc.text('Nenhuma manutenção registrada ainda.', 14, y);
    y += 6;
  } else {
    payload.maintenance_logs.slice(0, 8).forEach(m => {
      doc.text(`• ${m.date} | ${m.item_name} | ${m.odometer.toLocaleString('pt-BR')} km | R$ ${m.cost.toFixed(2)} | Oficina: ${m.workshop || '-'}`, 14, y);
      y += 6;
    });
  }

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Gerado offline no dispositivo pelo aplicativo Meu Fiesta em ${new Date().toLocaleString('pt-BR')}`, 14, 285);

  return doc;
}
