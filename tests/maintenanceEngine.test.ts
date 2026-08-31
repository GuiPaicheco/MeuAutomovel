import { describe, it, expect } from 'vitest';
import { computeMaintenanceStatus, updateAllMaintenanceItems } from '../src/domain/maintenanceEngine';
import { MaintenanceItem } from '../src/domain/types';

describe('Maintenance Engine', () => {
  const sampleOilItem: MaintenanceItem = {
    id: 'maint-oil',
    name: 'Troca de óleo do motor',
    category: 'Motor',
    interval_km: 10000,
    interval_months: 12,
    severe_interval_km: 5000,
    severe_interval_months: 6,
    checklist: ['Trocar óleo', 'Trocar filtro'],
    description: '',
    icon: 'Droplet',
    last_odometer: 74000,
    last_date: '2024-01-12',
    next_odometer: 84000,
    next_date: '2025-01-12',
    progress_percent: 0,
    status: 'em_dia'
  };

  it('calculates status as PRÓXIMA when 1.440 km remain out of 10.000 km', () => {
    // Current km = 82.560 (driven 8.560 km since 74.000 km -> 1.440 km remaining)
    const currentKm = 82560;
    const testDate = new Date('2024-05-24');

    const result = computeMaintenanceStatus(sampleOilItem, currentKm, testDate, false);
    expect(result.remaining_km).toBe(1440);
    expect(result.status).toBe('proxima');
    expect(result.progress_percent).toBe(86);
    expect(result.due_summary_text).toContain('1.440 km');
  });

  it('reduces interval in severe usage mode and flags ATENÇÃO/ATRASADA accordingly', () => {
    // In severe mode, interval is 5.000 km.
    // Driven 8.560 km since last -> exceeds 5.000 km -> Overdue (ATRASADA)!
    const currentKm = 82560;
    const testDate = new Date('2024-05-24');

    const result = computeMaintenanceStatus(sampleOilItem, currentKm, testDate, true);
    expect(result.remaining_km).toBeLessThan(0);
    expect(result.status).toBe('atrasada');
    expect(result.due_summary_text).toContain('Vencida');
  });
});
