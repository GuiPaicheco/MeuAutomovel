export type VehicleType = 'carro' | 'moto' | 'outro';

export type FuelType = 'etanol' | 'gasolina_comum' | 'gasolina_aditivada' | 'diesel' | 'gnv' | 'eletrico';

export type MaintenanceStatus = 'em_dia' | 'proxima' | 'atencao' | 'atrasada';

export type HealthStatus = 'OK' | 'ATENÇÃO' | 'URGENTE';

export type HealthCategory = 
  | 'motor' 
  | 'oleo' 
  | 'arrefecimento' 
  | 'freios' 
  | 'pneus' 
  | 'bateria' 
  | 'transmissao' 
  | 'iluminacao'
  | 'relacao';

export interface Vehicle {
  id: string;
  type?: VehicleType; // 'carro' | 'moto' | 'outro'
  nickname: string;
  plate: string;
  renavam: string;
  vin: string;
  engine_number: string;
  brand: string;
  model: string;
  year: number;
  version: string;
  engine: string;
  transmission: 'manual' | 'automatica';
  doors?: number;
  color: string;
  fuel: string;
  purchase_date: string;
  purchase_km: number;
  current_km: number;
  fuel_level_percent: number; // e.g. 35%
  estimated_range_km: number; // e.g. 248 km
  owner: string;
  notes: string;
  photo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Refuel {
  id: string;
  vehicle_id: string;
  date: string;
  fuel_type: FuelType;
  liters: number;
  price_per_liter: number;
  total_amount: number;
  odometer: number;
  km_traveled?: number;
  km_per_liter?: number;
  cost_per_km?: number;
  gas_station?: string;
  notes?: string;
  created_at: string;
}

export interface FuelPrice {
  id: string;
  fuel_type: FuelType;
  price: number;
  updated_at: string;
}

export interface MaintenanceItem {
  id: string;
  name: string;
  category: string;
  interval_km: number;
  interval_months: number;
  severe_interval_km: number;
  severe_interval_months: number;
  checklist: string[];
  description: string;
  icon: string;
  last_odometer: number;
  last_date: string;
  next_odometer: number;
  next_date: string;
  progress_percent: number;
  status: MaintenanceStatus;
}

export interface MaintenanceLog {
  id: string;
  vehicle_id: string;
  maintenance_item_id?: string;
  item_name: string;
  date: string;
  odometer: number;
  cost: number;
  workshop: string;
  parts: string;
  notes: string;
  photo_url?: string;
  document_url?: string;
  created_at: string;
}

export interface Expense {
  id: string;
  vehicle_id: string;
  category: 'Combustível' | 'Manutenção' | 'Pneus' | 'Seguro' | 'Impostos' | 'Lavagem' | 'Estacionamento' | 'Acessórios' | 'Outros';
  title: string;
  amount: number;
  date: string;
  odometer?: number;
  notes?: string;
  created_at: string;
}

export interface TireRecord {
  id: string;
  vehicle_id: string;
  position: 'dianteiro_esquerdo' | 'dianteiro_direito' | 'traseiro_esquerdo' | 'traseiro_direito' | 'estepe' | 'dianteiro' | 'traseiro';
  size: string; // e.g. "195/50 R16" or "110/70 R17"
  brand: string;
  model: string;
  install_date: string;
  install_km: number;
  tread_depth_mm: number; // Desgaste em mm
  recommended_psi_normal: number; // PSI Carga Normal (ex: 31 Dianteiro, 26 Traseiro / Moto: 29 D, 33 T)
  recommended_psi_full: number; // PSI Carga Total (ex: 35 Dianteiro, 41 Traseiro / Moto: 33 D, 36 T)
  last_psi_measured: number;
  last_pressure_date: string;
  notes?: string;
}

export interface DocumentRecord {
  id: string;
  vehicle_id: string;
  title: string;
  category: 'CRLV' | 'Seguro' | 'CNH' | 'Nota Fiscal' | 'Comprovante' | 'Laudo' | 'Outro';
  expiration_date?: string;
  issuer?: string;
  document_number?: string;
  file_base64?: string;
  file_name?: string;
  notes?: string;
  created_at: string;
}

export interface ManualSection {
  id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
  page_range?: string;
  official_source_status: 'available' | 'waiting_official_manual';
  content?: string;
  subsections?: {
    id: string;
    title: string;
    page: number;
    text: string;
    warnings?: string[];
  }[];
}

export interface FuseItem {
  id: string;
  number: number;
  box_location: 'engine' | 'cabin' | 'battery'; // Compartimento do motor, Interna/passageiro, Bateria
  rating_amps: number;
  color_code: string;
  circuit_name: string;
  description: string;
  icon?: string;
}

export interface DashboardLight {
  id: string;
  name: string;
  symbol_svg: string;
  color: 'red' | 'amber' | 'green' | 'blue' | 'white';
  severity: 'INFORMATIVO' | 'ATENÇÃO' | 'URGENTE';
  meaning: string;
  action_recommended: string;
  can_continue_driving: boolean;
  when_to_stop: string;
  manual_page?: number;
}

export interface QuickGuide {
  id: string;
  title: string;
  category: 'Manutenção' | 'Emergências' | 'Dicas' | 'Tecnologia';
  thumbnail_desc: string;
  icon: string;
  tools_needed: string[];
  location: string;
  steps: string[];
  precautions: string[];
  when_not_to_do: string[];
  manual_reference: string;
}

export interface DashboardCheck {
  id: string;
  item: string;
  status: 'ok' | 'check' | 'urgent';
  checked_at: string;
  notes?: string;
}

export interface VehicleAlert {
  id: string;
  type: 'maintenance' | 'tire' | 'document' | 'fuel' | 'inspection';
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'urgent';
  due_km?: number;
  due_date?: string;
  is_active: boolean;
  action_route?: string;
}

export interface VehicleTimelineEvent {
  id: string;
  date: string;
  odometer: number;
  type: 'Abastecimento' | 'Manutenção' | 'Despesa' | 'Calibragem' | 'Documento' | 'Checklist' | 'Observação';
  title: string;
  cost?: number;
  details?: string;
  photo_url?: string;
}

export interface AppSettings {
  severe_usage_enabled: boolean;
  severe_usage_note?: string;
  fuel_ethanol_threshold: number; // Default 0.70 (70%)
  commute_highway_km_day: number; // 50 km/day
  commute_hills_km_day: number; // 20 km/day
  hide_sensitive_data: boolean;
  theme: 'dark' | 'light';
  notifications_enabled: boolean;
  user_name: string;
  onboarding_completed: boolean;
}
