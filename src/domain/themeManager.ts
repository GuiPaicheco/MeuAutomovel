export interface ThemeColors {
  id: string;
  name: string;
  description: string;
  bgMain: string;
  bgHeader: string;
  bgCard: string;
  bgCardHover: string;
  bgCardInner: string;
  borderCard: string;
  borderSubtle: string;
  accentPrimary: string;
  accentHover: string;
  accentLight: string;
  accentGlow: string;
  isCustom?: boolean;
}

export const THEME_PRESETS: ThemeColors[] = [
  {
    id: 'roxo_royal',
    name: 'Roxo Royal (#3C096C & #240046)',
    description: 'Paleta nobre de roxo escuro com realces em ametista',
    bgMain: '#10002B',
    bgHeader: 'rgba(26, 0, 56, 0.92)',
    bgCard: '#240046',
    bgCardHover: '#2F0558',
    bgCardInner: '#170030',
    borderCard: '#3C096C',
    borderSubtle: '#5A189A',
    accentPrimary: '#7B2CBF',
    accentHover: '#9D4EDD',
    accentLight: '#C77DFF',
    accentGlow: 'rgba(123, 44, 191, 0.45)'
  },
  {
    id: 'roxo_profundo',
    name: 'Roxo Noturno Profundo',
    description: 'Fundo ultra escuro com cartões em #240046 e bordas #3C096C',
    bgMain: '#0B0017',
    bgHeader: 'rgba(19, 0, 41, 0.94)',
    bgCard: '#240046',
    bgCardHover: '#330263',
    bgCardInner: '#120024',
    borderCard: '#3C096C',
    borderSubtle: '#7B2CBF',
    accentPrimary: '#9D4EDD',
    accentHover: '#C77DFF',
    accentLight: '#E0AAFF',
    accentGlow: 'rgba(157, 78, 221, 0.5)'
  },
  {
    id: 'grafite_noturno',
    name: 'Grafite Noturno (Clássico)',
    description: 'Tons escuros neutros com detalhes em esmeralda',
    bgMain: '#070B11',
    bgHeader: 'rgba(11, 17, 27, 0.92)',
    bgCard: '#101726',
    bgCardHover: '#162033',
    bgCardInner: '#0A0F1A',
    borderCard: '#1C263A',
    borderSubtle: '#2E4163',
    accentPrimary: '#10B981',
    accentHover: '#34D399',
    accentLight: '#6EE7B7',
    accentGlow: 'rgba(16, 185, 129, 0.35)'
  },
  {
    id: 'esmeralda_escuro',
    name: 'Esmeralda Noturno',
    description: 'Paleta escura verde petróleo e esmeralda',
    bgMain: '#031410',
    bgHeader: 'rgba(4, 28, 23, 0.92)',
    bgCard: '#082820',
    bgCardHover: '#0C382D',
    bgCardInner: '#041813',
    borderCard: '#0F4D3C',
    borderSubtle: '#156B54',
    accentPrimary: '#10B981',
    accentHover: '#34D399',
    accentLight: '#6EE7B7',
    accentGlow: 'rgba(16, 185, 129, 0.45)'
  },
  {
    id: 'rubi_escuro',
    name: 'Rubi & Carmim Noturno',
    description: 'Paleta escura com tons de vinho e rubi',
    bgMain: '#140308',
    bgHeader: 'rgba(28, 4, 12, 0.92)',
    bgCard: '#2B0815',
    bgCardHover: '#3B0C1E',
    bgCardInner: '#1A030C',
    borderCard: '#520F28',
    borderSubtle: '#7A163B',
    accentPrimary: '#E11D48',
    accentHover: '#FB7185',
    accentLight: '#FDA4AF',
    accentGlow: 'rgba(225, 29, 72, 0.45)'
  }
];

const STORAGE_KEY = 'meuautomovel_theme_config';

export class ThemeManager {
  private static currentTheme: ThemeColors = THEME_PRESETS[0];

  public static getStoredTheme(): ThemeColors {
    if (typeof window === 'undefined') return THEME_PRESETS[0];
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return THEME_PRESETS[0];
    try {
      return JSON.parse(raw);
    } catch {
      return THEME_PRESETS[0];
    }
  }

  public static applyTheme(theme: ThemeColors): void {
    this.currentTheme = theme;
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    root.style.setProperty('--color-bg-main', theme.bgMain);
    root.style.setProperty('--color-bg-header', theme.bgHeader);
    root.style.setProperty('--color-bg-card', theme.bgCard);
    root.style.setProperty('--color-bg-card-hover', theme.bgCardHover);
    root.style.setProperty('--color-bg-card-inner', theme.bgCardInner);
    root.style.setProperty('--color-border-card', theme.borderCard);
    root.style.setProperty('--color-border-subtle', theme.borderSubtle);
    root.style.setProperty('--color-accent-primary', theme.accentPrimary);
    root.style.setProperty('--color-accent-hover', theme.accentHover);
    root.style.setProperty('--color-accent-light', theme.accentLight);
    root.style.setProperty('--color-accent-glow', theme.accentGlow);

    // Also update body background
    if (document.body) {
      document.body.style.backgroundColor = theme.bgMain;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch {}
  }

  public static setPresetById(id: string): ThemeColors {
    const preset = THEME_PRESETS.find(p => p.id === id) || THEME_PRESETS[0];
    this.applyTheme(preset);
    return preset;
  }

  public static setCustomTheme(customColors: Partial<ThemeColors>): ThemeColors {
    const base = THEME_PRESETS[0];
    const custom: ThemeColors = {
      ...base,
      ...customColors,
      id: 'custom',
      name: 'Personalizado',
      description: 'Cores personalizadas pelo usuário',
      isCustom: true
    };
    this.applyTheme(custom);
    return custom;
  }

  public static init(): ThemeColors {
    const theme = this.getStoredTheme();
    this.applyTheme(theme);
    return theme;
  }
}
