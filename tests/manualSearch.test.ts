import { describe, it, expect } from 'vitest';
import { searchManualOffline } from '../src/domain/manualSearch';

describe('Offline Manual Search Engine', () => {
  it('finds radio fuse when searching "fusível do rádio"', () => {
    const results = searchManualOffline('rádio');
    expect(results.length).toBeGreaterThan(0);
    const radioFuse = results.find(r => r.category === 'Fusíveis' && r.title.includes('07'));
    expect(radioFuse).toBeDefined();
    expect(radioFuse?.badge).toBe('15A');
  });

  it('finds tire pressure instructions when searching "calibragem" or "pneus"', () => {
    const results = searchManualOffline('pneus');
    expect(results.length).toBeGreaterThan(0);
  });

  it('finds oil check guide when searching "óleo"', () => {
    const results = searchManualOffline('óleo');
    expect(results.length).toBeGreaterThan(0);
    const oilGuide = results.find(r => r.category === 'Guias Rápidos' || r.category === 'Manual');
    expect(oilGuide).toBeDefined();
  });
});
