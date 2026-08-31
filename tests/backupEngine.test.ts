import { describe, it, expect } from 'vitest';
import { 
  generateBackupJson, 
  validateAndParseBackupJson, 
  exportRefuelsCsv, 
  exportMaintenanceCsv 
} from '../src/domain/backupEngine';
import { INITIAL_VEHICLE, INITIAL_REFUELS, INITIAL_MAINTENANCE_ITEMS, INITIAL_SETTINGS } from '../src/db/database';

describe('Backup and Export Engine', () => {
  it('generates valid JSON backup and restores exact data structure', () => {
    const payload = {
      vehicle: INITIAL_VEHICLE,
      refuels: INITIAL_REFUELS,
      fuel_prices: [],
      maintenance_items: INITIAL_MAINTENANCE_ITEMS,
      maintenance_logs: [],
      expenses: [],
      tires: [],
      documents: [],
      settings: INITIAL_SETTINGS,
      timeline: []
    };

    const jsonStr = generateBackupJson(payload);
    expect(jsonStr).toContain('Meu Fiesta');
    expect(jsonStr).toContain('Guilherme Paicheco Ferreira');

    const restored = validateAndParseBackupJson(jsonStr);
    expect(restored.vehicle?.model).toBe('Fiesta');
    expect(restored.refuels.length).toBe(INITIAL_REFUELS.length);
    expect(restored.maintenance_items.length).toBe(INITIAL_MAINTENANCE_ITEMS.length);
  });

  it('exports CSV formatted strings correctly', () => {
    const csv = exportRefuelsCsv(INITIAL_REFUELS);
    expect(csv).toContain('Data;Combustível;Litros');
    expect(csv).toContain('Gasolina Aditivada');
  });
});
