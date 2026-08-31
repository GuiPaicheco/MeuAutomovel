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
  VehicleTimelineEvent, 
  VehicleAlert 
} from '../domain/types';
import { FIESTA_MANUAL_SECTIONS } from './manualDatabase';
import { FIESTA_FUSES } from './fusesDatabase';
import { FIESTA_DASHBOARD_LIGHTS } from './dashboardLightsDatabase';
import { FIESTA_QUICK_GUIDES } from './quickGuidesDatabase';
import { computeMaintenanceStatus } from '../domain/maintenanceEngine';
import { calculateFuelRecommendation } from '../domain/fuelCalculator';

const STORAGE_KEYS = {
  VEHICLE: 'meufiesta_db_vehicle',
  REFUELS: 'meufiesta_db_refuels',
  FUEL_PRICES: 'meufiesta_db_fuel_prices',
  MAINTENANCE_ITEMS: 'meufiesta_db_maint_items',
  MAINTENANCE_LOGS: 'meufiesta_db_maint_logs',
  EXPENSES: 'meufiesta_db_expenses',
  TIRES: 'meufiesta_db_tires',
  DOCUMENTS: 'meufiesta_db_documents',
  SETTINGS: 'meufiesta_db_settings',
  TIMELINE: 'meufiesta_db_timeline',
  ALERTS: 'meufiesta_db_alerts'
};

export const INITIAL_VEHICLE: Vehicle = {
  id: 'veh-fiesta-2014',
  nickname: 'Meu Fiesta',
  plate: 'BRA2E19',
  renavam: '00987654321',
  vin: '9BFBS55A0EB123456',
  engine_number: 'N4T16A99882',
  brand: 'Ford',
  model: 'Fiesta',
  year: 2014,
  version: 'SE',
  engine: '1.6 TiVCT Flex',
  transmission: 'automatica',
  doors: 5,
  color: 'Preta',
  fuel: 'Flex (Etanol / Gasolina)',
  purchase_date: '2020-01-15',
  purchase_km: 45000,
  current_km: 82560,
  fuel_level_percent: 35,
  estimated_range_km: 248,
  owner: 'Guilherme Paicheco Ferreira',
  notes: 'Ford New Fiesta Hatch 1.6 Automático Powershift 2014 Preto.',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const INITIAL_PRICES: FuelPrice[] = [
  { id: 'price-etanol', fuel_type: 'etanol', price: 4.29, updated_at: new Date().toISOString() },
  { id: 'price-comum', fuel_type: 'gasolina_comum', price: 5.99, updated_at: new Date().toISOString() },
  { id: 'price-aditivada', fuel_type: 'gasolina_aditivada', price: 6.19, updated_at: new Date().toISOString() }
];

export const INITIAL_REFUELS: Refuel[] = [
  {
    id: 'ref-1',
    vehicle_id: 'veh-fiesta-2014',
    date: '2024-05-24',
    fuel_type: 'gasolina_aditivada',
    liters: 38.7,
    price_per_liter: 6.19,
    total_amount: 239.55,
    odometer: 82560,
    km_traveled: 398,
    km_per_liter: 10.3,
    cost_per_km: 0.60,
    gas_station: 'Posto Ipiranga Rápido',
    notes: 'Tanque cheio com aditivada para trajeto diário',
    created_at: '2024-05-24T18:30:00Z'
  },
  {
    id: 'ref-2',
    vehicle_id: 'veh-fiesta-2014',
    date: '2024-05-10',
    fuel_type: 'etanol',
    liters: 36.7,
    price_per_liter: 4.29,
    total_amount: 157.44,
    odometer: 81980,
    km_traveled: 308,
    km_per_liter: 8.4,
    cost_per_km: 0.51,
    gas_station: 'Posto Shell V-Power',
    notes: 'Abastecimento etanol',
    created_at: '2024-05-10T14:15:00Z'
  },
  {
    id: 'ref-3',
    vehicle_id: 'veh-fiesta-2014',
    date: '2024-04-25',
    fuel_type: 'gasolina_aditivada',
    liters: 38.2,
    price_per_liter: 6.19,
    total_amount: 236.26,
    odometer: 81430,
    km_traveled: 385,
    km_per_liter: 10.1,
    cost_per_km: 0.61,
    gas_station: 'Posto Petrobras BR',
    notes: 'Gasolina aditivada Grid',
    created_at: '2024-04-25T19:00:00Z'
  },
  {
    id: 'ref-4',
    vehicle_id: 'veh-fiesta-2014',
    date: '2024-04-12',
    fuel_type: 'etanol',
    liters: 35.9,
    price_per_liter: 4.19,
    total_amount: 150.52,
    odometer: 80870,
    km_traveled: 294,
    km_per_liter: 8.2,
    cost_per_km: 0.51,
    gas_station: 'Posto Shell Express',
    notes: 'Etanol comum',
    created_at: '2024-04-12T11:45:00Z'
  },
  {
    id: 'ref-5',
    vehicle_id: 'veh-fiesta-2014',
    date: '2024-03-26',
    fuel_type: 'gasolina_comum',
    liters: 37.5,
    price_per_liter: 5.99,
    total_amount: 224.63,
    odometer: 80060,
    km_traveled: 360,
    km_per_liter: 9.6,
    cost_per_km: 0.62,
    gas_station: 'Posto Ipiranga Av. Central',
    notes: 'Gasolina comum',
    created_at: '2024-03-26T17:20:00Z'
  }
];

export const INITIAL_MAINTENANCE_ITEMS: MaintenanceItem[] = [
  {
    id: 'maint-oil',
    name: 'Troca de óleo do motor',
    category: 'Motor',
    interval_km: 10000,
    interval_months: 12,
    severe_interval_km: 5000,
    severe_interval_months: 6,
    checklist: [
      'Trocar óleo do motor (Motorcraft 5W-20 ou 5W-30)',
      'Trocar filtro de óleo',
      'Verificar nível de fluidos e vazamentos no cárter',
      'Substituir anel de vedação do bujão'
    ],
    description: 'A cada 10.000 km ou 12 meses (ou 5.000 km em uso severo)',
    icon: 'Droplet',
    last_odometer: 74000,
    last_date: '2024-01-12',
    next_odometer: 84000,
    next_date: '2025-01-12',
    progress_percent: 86,
    status: 'proxima'
  },
  {
    id: 'maint-oil-filter',
    name: 'Filtro de óleo',
    category: 'Filtros',
    interval_km: 10000,
    interval_months: 12,
    severe_interval_km: 5000,
    severe_interval_months: 6,
    checklist: [
      'Substituir elemento filtrante original',
      'Lubrificar junta de borracha com óleo novo antes da instalação'
    ],
    description: 'Substituído junto com a troca de óleo',
    icon: 'Filter',
    last_odometer: 74000,
    last_date: '2024-01-12',
    next_odometer: 84000,
    next_date: '2025-01-12',
    progress_percent: 86,
    status: 'proxima'
  },
  {
    id: 'maint-tires-calib',
    name: 'Calibração dos pneus',
    category: 'Pneus',
    interval_km: 1000,
    interval_months: 1,
    severe_interval_km: 500,
    severe_interval_months: 1,
    checklist: [
      'Calibrar dianteiros em 31 PSI (Carga Normal)',
      'Calibrar traseiros em 26 PSI (Carga Normal)',
      'Verificar estepe em 41 PSI'
    ],
    description: 'Calibragem semanal recomendada a frio',
    icon: 'CircleDot',
    last_odometer: 81800,
    last_date: '2024-05-18',
    next_odometer: 82800,
    next_date: '2024-06-18',
    progress_percent: 77,
    status: 'atencao'
  },
  {
    id: 'maint-align-bal',
    name: 'Alinhamento e balanceamento',
    category: 'Suspensão',
    interval_km: 10000,
    interval_months: 12,
    severe_interval_km: 5000,
    severe_interval_months: 6,
    checklist: [
      'Alinhamento geométrico computadorizado dianteiro e traseiro',
      'Balanceamento dinâmico das 4 rodas de liga leve',
      'Inspeção de buchas e pivôs da suspensão'
    ],
    description: 'A cada 10.000 km ou ao notar vibração no volante',
    icon: 'Compass',
    last_odometer: 74000,
    last_date: '2024-01-12',
    next_odometer: 84000,
    next_date: '2025-01-12',
    progress_percent: 86,
    status: 'proxima'
  },
  {
    id: 'maint-air-filter',
    name: 'Filtro de ar do motor',
    category: 'Filtros',
    interval_km: 20000,
    interval_months: 24,
    severe_interval_km: 10000,
    severe_interval_months: 12,
    checklist: [
      'Remover tampa da caixa de ar',
      'Substituir elemento filtrante',
      'Limpar compartimento da caixa de ar'
    ],
    description: 'A cada 20.000 km ou 2 anos',
    icon: 'Wind',
    last_odometer: 74000,
    last_date: '2024-01-12',
    next_odometer: 94000,
    next_date: '2026-01-12',
    progress_percent: 43,
    status: 'em_dia'
  },
  {
    id: 'maint-spark-plugs',
    name: 'Velas de ignição',
    category: 'Ignição',
    interval_km: 40000,
    interval_months: 36,
    severe_interval_km: 20000,
    severe_interval_months: 24,
    checklist: [
      'Substituir 4 velas de ignição originais',
      'Inspecionar cabos e bobina'
    ],
    description: 'A cada 40.000 km ou 3 anos',
    icon: 'Zap',
    last_odometer: 60000,
    last_date: '2023-01-10',
    next_odometer: 100000,
    next_date: '2026-01-10',
    progress_percent: 56,
    status: 'em_dia'
  },
  {
    id: 'maint-brake-fluid',
    name: 'Fluido de freio DOT 4 LV',
    category: 'Freios',
    interval_km: 40000,
    interval_months: 24,
    severe_interval_km: 20000,
    severe_interval_months: 12,
    checklist: [
      'Sangria e substituição completa do fluido DOT 4 de baixa viscosidade',
      'Teste de ponto de ebulição do fluido'
    ],
    description: 'A cada 2 anos (24 meses) obrigatoriamente',
    icon: 'Disc',
    last_odometer: 60000,
    last_date: '2023-01-10',
    next_odometer: 100000,
    next_date: '2025-01-10',
    progress_percent: 68,
    status: 'em_dia'
  }
];

export const INITIAL_MAINTENANCE_LOGS: MaintenanceLog[] = [
  {
    id: 'log-1',
    vehicle_id: 'veh-fiesta-2014',
    item_name: 'Troca de Óleo + Filtro + Alinhamento',
    date: '2024-01-12',
    odometer: 74000,
    cost: 380.00,
    workshop: 'Oficina Especializada Ford',
    parts: '4L Óleo Motorcraft 5W-20 Sintético, Filtro de óleo original, Filtro de ar novo',
    notes: 'Revisão preventiva periódica de 70k km.',
    created_at: '2024-01-12T16:00:00Z'
  },
  {
    id: 'log-2',
    vehicle_id: 'veh-fiesta-2014',
    item_name: 'Pastilhas de freio dianteiras',
    date: '2023-08-15',
    odometer: 68500,
    cost: 250.00,
    workshop: 'Freios & Cia',
    parts: 'Jogo de pastilhas dianteiras Fras-le + retífica de discos',
    notes: 'Substituição por desgaste preventivo.',
    created_at: '2023-08-15T15:30:00Z'
  }
];

export const INITIAL_TIRES: TireRecord[] = [
  {
    id: 'tire-fl',
    vehicle_id: 'veh-fiesta-2014',
    position: 'dianteiro_esquerdo',
    size: '195/50 R16 88V',
    brand: 'Pirelli',
    model: 'Cinturato P7',
    install_date: '2023-03-10',
    install_km: 65000,
    tread_depth_mm: 5.8,
    recommended_psi_normal: 31,
    recommended_psi_full: 35,
    last_psi_measured: 30.5,
    last_pressure_date: '2024-05-18',
    notes: 'Desgaste regular e uniforme.'
  },
  {
    id: 'tire-fr',
    vehicle_id: 'veh-fiesta-2014',
    position: 'dianteiro_direito',
    size: '195/50 R16 88V',
    brand: 'Pirelli',
    model: 'Cinturato P7',
    install_date: '2023-03-10',
    install_km: 65000,
    tread_depth_mm: 5.7,
    recommended_psi_normal: 31,
    recommended_psi_full: 35,
    last_psi_measured: 31.0,
    last_pressure_date: '2024-05-18',
    notes: 'Pressão ideal mantida.'
  },
  {
    id: 'tire-rl',
    vehicle_id: 'veh-fiesta-2014',
    position: 'traseiro_esquerdo',
    size: '195/50 R16 88V',
    brand: 'Pirelli',
    model: 'Cinturato P7',
    install_date: '2023-03-10',
    install_km: 65000,
    tread_depth_mm: 6.2,
    recommended_psi_normal: 26,
    recommended_psi_full: 41,
    last_psi_measured: 25.5,
    last_pressure_date: '2024-05-18',
    notes: 'Excelente estado.'
  },
  {
    id: 'tire-rr',
    vehicle_id: 'veh-fiesta-2014',
    position: 'traseiro_direito',
    size: '195/50 R16 88V',
    brand: 'Pirelli',
    model: 'Cinturato P7',
    install_date: '2023-03-10',
    install_km: 65000,
    tread_depth_mm: 6.1,
    recommended_psi_normal: 26,
    recommended_psi_full: 41,
    last_psi_measured: 26.0,
    last_pressure_date: '2024-05-18',
    notes: 'Excelente estado.'
  },
  {
    id: 'tire-spare',
    vehicle_id: 'veh-fiesta-2014',
    position: 'estepe',
    size: '175/65 R14',
    brand: 'Continental',
    model: 'ContiPowerContact',
    install_date: '2020-01-15',
    install_km: 45000,
    tread_depth_mm: 7.5,
    recommended_psi_normal: 41,
    recommended_psi_full: 41,
    last_psi_measured: 40.0,
    last_pressure_date: '2024-04-10',
    notes: 'Estepe temporário em perfeito estado de conservação.'
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'exp-1', vehicle_id: 'veh-fiesta-2014', category: 'Seguro', title: 'Seguro Auto Anual (Porto Seguro)', amount: 2150.00, date: '2024-02-10', notes: 'Parcela única com cobertura total contra terceiros e vidros.', created_at: '2024-02-10T10:00:00Z' },
  { id: 'exp-2', vehicle_id: 'veh-fiesta-2014', category: 'Impostos', title: 'IPVA + Licenciamento Anual 2024', amount: 1420.50, date: '2024-01-20', notes: 'Cota única com desconto.', created_at: '2024-01-20T10:00:00Z' },
  { id: 'exp-3', vehicle_id: 'veh-fiesta-2014', category: 'Lavagem', title: 'Lavagem detalhada + cera de carnaúba', amount: 80.00, date: '2024-05-12', notes: 'Limpeza de chassi e proteção de pintura preta.', created_at: '2024-05-12T10:00:00Z' }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  { id: 'doc-1', vehicle_id: 'veh-fiesta-2014', title: 'CRLV Digital 2024', category: 'CRLV', document_number: '00987654321', expiration_date: '2025-10-31', issuer: 'DETRAN', notes: 'Licenciamento 2024 quitado.', created_at: '2024-01-20T10:00:00Z' },
  { id: 'doc-2', vehicle_id: 'veh-fiesta-2014', title: 'Apólice de Seguro', category: 'Seguro', document_number: 'AP-99881122', expiration_date: '2025-02-10', issuer: 'Porto Seguro', notes: 'Franquia reduzida e guincho 500 km.', created_at: '2024-02-10T11:00:00Z' }
];

export const INITIAL_SETTINGS: AppSettings = {
  severe_usage_enabled: false,
  severe_usage_note: 'Trajetos curtos abaixo de 8 km, uso diário em tráfego intenso urbano ou vias não pavimentadas.',
  fuel_ethanol_threshold: 0.70,
  commute_highway_km_day: 50, // 50 km/day (casa -> Prefeitura -> casa)
  commute_hills_km_day: 20,   // 20 km/day (casa -> Faculdade -> casa)
  hide_sensitive_data: false,
  theme: 'dark',
  notifications_enabled: true,
  user_name: 'Guilherme',
  onboarding_completed: true
};

class MemoryStorage {
  private store: { [key: string]: string } = {};
  getItem(key: string): string | null {
    return this.store[key] || null;
  }
  setItem(key: string, value: string): void {
    this.store[key] = value;
  }
  removeItem(key: string): void {
    delete this.store[key];
  }
  clear(): void {
    this.store = {};
  }
}

const safeStorage = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
  ? window.localStorage
  : new MemoryStorage();

export class AppDatabase {
  private static instance: AppDatabase;

  public static getInstance(): AppDatabase {
    if (!AppDatabase.instance) {
      AppDatabase.instance = new AppDatabase();
      AppDatabase.instance.init();
    }
    return AppDatabase.instance;
  }

  private init() {
    if (!safeStorage.getItem(STORAGE_KEYS.VEHICLE)) {
      this.seedInitialData();
    }
  }

  public seedInitialData() {
    safeStorage.setItem(STORAGE_KEYS.VEHICLE, JSON.stringify(INITIAL_VEHICLE));
    safeStorage.setItem(STORAGE_KEYS.FUEL_PRICES, JSON.stringify(INITIAL_PRICES));
    safeStorage.setItem(STORAGE_KEYS.REFUELS, JSON.stringify(INITIAL_REFUELS));
    safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_ITEMS, JSON.stringify(INITIAL_MAINTENANCE_ITEMS));
    safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_LOGS, JSON.stringify(INITIAL_MAINTENANCE_LOGS));
    safeStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(INITIAL_EXPENSES));
    safeStorage.setItem(STORAGE_KEYS.TIRES, JSON.stringify(INITIAL_TIRES));
    safeStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(INITIAL_DOCUMENTS));
    safeStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SETTINGS));
  }

  public wipeAllData() {
    safeStorage.removeItem(STORAGE_KEYS.VEHICLE);
    safeStorage.removeItem(STORAGE_KEYS.FUEL_PRICES);
    safeStorage.removeItem(STORAGE_KEYS.REFUELS);
    safeStorage.removeItem(STORAGE_KEYS.MAINTENANCE_ITEMS);
    safeStorage.removeItem(STORAGE_KEYS.MAINTENANCE_LOGS);
    safeStorage.removeItem(STORAGE_KEYS.EXPENSES);
    safeStorage.removeItem(STORAGE_KEYS.TIRES);
    safeStorage.removeItem(STORAGE_KEYS.DOCUMENTS);
    safeStorage.removeItem(STORAGE_KEYS.SETTINGS);
    safeStorage.removeItem(STORAGE_KEYS.TIMELINE);
    safeStorage.removeItem(STORAGE_KEYS.ALERTS);
  }

  // Vehicle methods
  public getVehicle(): Vehicle {
    const raw = safeStorage.getItem(STORAGE_KEYS.VEHICLE);
    return raw ? JSON.parse(raw) : INITIAL_VEHICLE;
  }

  public saveVehicle(vehicle: Vehicle) {
    vehicle.updated_at = new Date().toISOString();
    safeStorage.setItem(STORAGE_KEYS.VEHICLE, JSON.stringify(vehicle));
  }

  // Refuels methods
  public getRefuels(): Refuel[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.REFUELS);
    return raw ? JSON.parse(raw) : [];
  }

  public addRefuel(refuel: Omit<Refuel, 'id' | 'created_at'>): Refuel {
    const refuels = this.getRefuels();
    const newRefuel: Refuel = {
      ...refuel,
      id: 'ref-' + Date.now(),
      created_at: new Date().toISOString()
    };
    const updated = [newRefuel, ...refuels];
    safeStorage.setItem(STORAGE_KEYS.REFUELS, JSON.stringify(updated));

    // Update vehicle km if greater
    const vehicle = this.getVehicle();
    if (newRefuel.odometer > vehicle.current_km) {
      vehicle.current_km = newRefuel.odometer;
      this.saveVehicle(vehicle);
    }
    return newRefuel;
  }

  // Fuel Prices methods
  public getFuelPrices(): FuelPrice[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.FUEL_PRICES);
    return raw ? JSON.parse(raw) : INITIAL_PRICES;
  }

  public updateFuelPrices(prices: FuelPrice[]) {
    safeStorage.setItem(STORAGE_KEYS.FUEL_PRICES, JSON.stringify(prices));
  }

  // Maintenance Items methods
  public getMaintenanceItems(): MaintenanceItem[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.MAINTENANCE_ITEMS);
    return raw ? JSON.parse(raw) : INITIAL_MAINTENANCE_ITEMS;
  }

  public saveMaintenanceItems(items: MaintenanceItem[]) {
    safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_ITEMS, JSON.stringify(items));
  }

  public getMaintenanceLogs(): MaintenanceLog[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.MAINTENANCE_LOGS);
    return raw ? JSON.parse(raw) : [];
  }

  public addMaintenanceLog(log: Omit<MaintenanceLog, 'id' | 'created_at'>): MaintenanceLog {
    const logs = this.getMaintenanceLogs();
    const newLog: MaintenanceLog = {
      ...log,
      id: 'maint-log-' + Date.now(),
      created_at: new Date().toISOString()
    };
    const updated = [newLog, ...logs];
    safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_LOGS, JSON.stringify(updated));

    // Update the corresponding maintenance item if matched
    if (log.maintenance_item_id) {
      const items = this.getMaintenanceItems();
      const itemIndex = items.findIndex(i => i.id === log.maintenance_item_id);
      if (itemIndex !== -1) {
        items[itemIndex].last_odometer = log.odometer;
        items[itemIndex].last_date = log.date;
        this.saveMaintenanceItems(items);
      }
    }
    return newLog;
  }

  // Expenses methods
  public getExpenses(): Expense[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.EXPENSES);
    return raw ? JSON.parse(raw) : [];
  }

  public addExpense(expense: Omit<Expense, 'id' | 'created_at'>): Expense {
    const expenses = this.getExpenses();
    const newExpense: Expense = {
      ...expense,
      id: 'exp-' + Date.now(),
      created_at: new Date().toISOString()
    };
    safeStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify([newExpense, ...expenses]));
    return newExpense;
  }

  // Tires methods
  public getTires(): TireRecord[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.TIRES);
    return raw ? JSON.parse(raw) : INITIAL_TIRES;
  }

  public updateTire(tire: TireRecord) {
    const tires = this.getTires();
    const index = tires.findIndex(t => t.id === tire.id);
    if (index !== -1) {
      tires[index] = tire;
    } else {
      tires.push(tire);
    }
    safeStorage.setItem(STORAGE_KEYS.TIRES, JSON.stringify(tires));
  }

  // Documents methods
  public getDocuments(): DocumentRecord[] {
    const raw = safeStorage.getItem(STORAGE_KEYS.DOCUMENTS);
    return raw ? JSON.parse(raw) : [];
  }

  public addDocument(doc: Omit<DocumentRecord, 'id' | 'created_at'>): DocumentRecord {
    const docs = this.getDocuments();
    const newDoc: DocumentRecord = {
      ...doc,
      id: 'doc-' + Date.now(),
      created_at: new Date().toISOString()
    };
    safeStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify([newDoc, ...docs]));
    return newDoc;
  }

  public deleteDocument(id: string) {
    const docs = this.getDocuments().filter(d => d.id !== id);
    safeStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(docs));
  }

  // Settings methods
  public getSettings(): AppSettings {
    const raw = safeStorage.getItem(STORAGE_KEYS.SETTINGS);
    return raw ? JSON.parse(raw) : INITIAL_SETTINGS;
  }

  public saveSettings(settings: AppSettings) {
    safeStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  // Backup & Restore
  public getFullBackupPayload() {
    return {
      vehicle: this.getVehicle(),
      refuels: this.getRefuels(),
      fuel_prices: this.getFuelPrices(),
      maintenance_items: this.getMaintenanceItems(),
      maintenance_logs: this.getMaintenanceLogs(),
      expenses: this.getExpenses(),
      tires: this.getTires(),
      documents: this.getDocuments(),
      settings: this.getSettings(),
      timeline: []
    };
  }

  public restoreFromPayload(data: ReturnType<typeof this.getFullBackupPayload>) {
    if (data.vehicle) safeStorage.setItem(STORAGE_KEYS.VEHICLE, JSON.stringify(data.vehicle));
    if (data.refuels) safeStorage.setItem(STORAGE_KEYS.REFUELS, JSON.stringify(data.refuels));
    if (data.fuel_prices) safeStorage.setItem(STORAGE_KEYS.FUEL_PRICES, JSON.stringify(data.fuel_prices));
    if (data.maintenance_items) safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_ITEMS, JSON.stringify(data.maintenance_items));
    if (data.maintenance_logs) safeStorage.setItem(STORAGE_KEYS.MAINTENANCE_LOGS, JSON.stringify(data.maintenance_logs));
    if (data.expenses) safeStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(data.expenses));
    if (data.tires) safeStorage.setItem(STORAGE_KEYS.TIRES, JSON.stringify(data.tires));
    if (data.documents) safeStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(data.documents));
    if (data.settings) safeStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
  }
}

export const db = AppDatabase.getInstance();
