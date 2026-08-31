import { describe, it, expect } from 'vitest';
import { calculateFuelRecommendation, computeFuelAnalytics } from '../src/domain/fuelCalculator';
import { FuelPrice, AppSettings, Refuel } from '../src/domain/types';

describe('Fuel Calculator Engine', () => {
  const defaultSettings: AppSettings = {
    severe_usage_enabled: false,
    fuel_ethanol_threshold: 0.70,
    commute_highway_km_day: 50,
    commute_hills_km_day: 20,
    hide_sensitive_data: false,
    theme: 'dark',
    notifications_enabled: true,
    user_name: 'Guilherme',
    onboarding_completed: true,
  };

  it('recommends Additive Gasoline when ethanol price is above 70% ratio', () => {
    const prices: FuelPrice[] = [
      { id: '1', fuel_type: 'etanol', price: 4.50, updated_at: '' },
      { id: '2', fuel_type: 'gasolina_comum', price: 5.99, updated_at: '' },
      { id: '3', fuel_type: 'gasolina_aditivada', price: 6.19, updated_at: '' },
    ];
    // Ratio = 4.50 / 6.19 = 0.727 (> 0.70)
    const result = calculateFuelRecommendation(prices, defaultSettings);
    expect(result.recommended_fuel).toBe('gasolina_aditivada');
    expect(result.price_ratio).toBeGreaterThan(0.70);
    expect(result.reason).toContain('gasolina aditivada');
  });

  it('recommends Ethanol when ethanol price is well below 70% threshold', () => {
    const prices: FuelPrice[] = [
      { id: '1', fuel_type: 'etanol', price: 3.80, updated_at: '' },
      { id: '2', fuel_type: 'gasolina_comum', price: 5.99, updated_at: '' },
      { id: '3', fuel_type: 'gasolina_aditivada', price: 6.19, updated_at: '' },
    ];
    // Ratio = 3.80 / 6.19 = 0.614 (< 0.70)
    const result = calculateFuelRecommendation(prices, defaultSettings);
    expect(result.recommended_fuel).toBe('etanol');
    expect(result.price_ratio).toBeLessThanOrEqual(0.70);
    expect(result.estimated_cost_per_km_ethanol).toBeLessThan(result.estimated_cost_per_km_gasoline);
  });

  it('calculates average km/L and cost/km from refuel history correctly', () => {
    const refuels: Refuel[] = [
      {
        id: '1',
        vehicle_id: 'v1',
        date: '2024-05-24',
        fuel_type: 'gasolina_aditivada',
        liters: 40,
        price_per_liter: 6.00,
        total_amount: 240.00,
        odometer: 82000,
        km_traveled: 400,
        km_per_liter: 10.0,
        cost_per_km: 0.60,
        created_at: ''
      },
      {
        id: '2',
        vehicle_id: 'v1',
        date: '2024-05-10',
        fuel_type: 'gasolina_aditivada',
        liters: 40,
        price_per_liter: 6.00,
        total_amount: 240.00,
        odometer: 81600,
        km_traveled: 440,
        km_per_liter: 11.0,
        cost_per_km: 0.55,
        created_at: ''
      }
    ];

    const stats = computeFuelAnalytics(refuels);
    expect(stats.average_km_per_liter).toBe(10.5);
    expect(stats.total_spent_30d).toBe(480.00);
    expect(stats.total_liters_30d).toBe(80.00);
  });
});
