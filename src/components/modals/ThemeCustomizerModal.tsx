import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { THEME_PRESETS, ThemeColors, ThemeManager } from '../../domain/themeManager';
import { Palette, Check, RotateCcw, Sparkles } from 'lucide-react';

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onThemeChanged?: (theme: ThemeColors) => void;
}

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({
  isOpen,
  onClose,
  onThemeChanged
}) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeColors>(() => ThemeManager.getStoredTheme());
  const [customBgMain, setCustomBgMain] = useState(currentTheme.bgMain);
  const [customBgCard, setCustomBgCard] = useState(currentTheme.bgCard);
  const [customBorder, setCustomBorder] = useState(currentTheme.borderCard);
  const [customAccent, setCustomAccent] = useState(currentTheme.accentPrimary);

  const handleSelectPreset = (preset: ThemeColors) => {
    ThemeManager.applyTheme(preset);
    setCurrentTheme(preset);
    setCustomBgMain(preset.bgMain);
    setCustomBgCard(preset.bgCard);
    setCustomBorder(preset.borderCard);
    setCustomAccent(preset.accentPrimary);
    if (onThemeChanged) onThemeChanged(preset);
  };

  const handleCustomColorChange = (field: 'bgMain' | 'bgCard' | 'borderCard' | 'accentPrimary', val: string) => {
    let updated = { ...currentTheme };
    if (field === 'bgMain') {
      setCustomBgMain(val);
      updated.bgMain = val;
    } else if (field === 'bgCard') {
      setCustomBgCard(val);
      updated.bgCard = val;
      updated.bgCardHover = val;
    } else if (field === 'borderCard') {
      setCustomBorder(val);
      updated.borderCard = val;
      updated.borderSubtle = val;
    } else if (field === 'accentPrimary') {
      setCustomAccent(val);
      updated.accentPrimary = val;
      updated.accentHover = val;
      updated.accentGlow = `${val}66`;
    }
    const custom = ThemeManager.setCustomTheme(updated);
    setCurrentTheme(custom);
    if (onThemeChanged) onThemeChanged(custom);
  };

  const handleResetToPurple = () => {
    handleSelectPreset(THEME_PRESETS[0]);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Personalização de Cores & Tema"
      subtitle="Escolha uma paleta pré-definida ou personalize com suas próprias cores"
    >
      <div className="space-y-4 text-xs">
        {/* Preset Palettes */}
        <div className="space-y-2">
          <span className="text-slate-300 font-semibold block px-1">
            Paletas Pré-configuradas
          </span>

          <div className="grid grid-cols-1 gap-2">
            {THEME_PRESETS.map((preset) => {
              const isSelected = currentTheme.id === preset.id;

              return (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-purple-400 bg-[#240046] shadow-md shadow-purple-900/40'
                      : 'border-slate-800 bg-[#16002E] hover:border-purple-600/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Color Swatch Dots */}
                    <div className="flex items-center -space-x-1.5 flex-shrink-0">
                      <span 
                        className="w-5 h-5 rounded-full border border-black/40 shadow-sm"
                        style={{ backgroundColor: preset.bgCard }}
                      />
                      <span 
                        className="w-5 h-5 rounded-full border border-black/40 shadow-sm"
                        style={{ backgroundColor: preset.borderCard }}
                      />
                      <span 
                        className="w-5 h-5 rounded-full border border-black/40 shadow-sm"
                        style={{ backgroundColor: preset.accentPrimary }}
                      />
                    </div>

                    <div>
                      <h4 className="font-bold text-white flex items-center gap-1.5">
                        {preset.name}
                        {preset.id === 'roxo_royal' && (
                          <span className="text-[9px] px-1.5 py-0.2 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30">
                            Padrão
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{preset.description}</p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="p-1 bg-purple-500 text-white rounded-full">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Colors Editor */}
        <div className="p-3.5 bg-[#170030] border border-[#3C096C] rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-purple-400" />
              <span>Ajustar Cores Personalizadas</span>
            </h4>
            <button
              onClick={handleResetToPurple}
              className="text-[11px] text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Restaurar Roxo Padrão
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Fundo da Aplicação</label>
              <div className="flex items-center gap-2 bg-[#10002B] border border-[#3C096C] rounded-lg p-1.5">
                <input
                  type="color"
                  value={customBgMain}
                  onChange={(e) => handleCustomColorChange('bgMain', e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[11px] text-slate-300 uppercase">{customBgMain}</span>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Cor dos Cartões</label>
              <div className="flex items-center gap-2 bg-[#10002B] border border-[#3C096C] rounded-lg p-1.5">
                <input
                  type="color"
                  value={customBgCard}
                  onChange={(e) => handleCustomColorChange('bgCard', e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[11px] text-slate-300 uppercase">{customBgCard}</span>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Cor das Bordas</label>
              <div className="flex items-center gap-2 bg-[#10002B] border border-[#3C096C] rounded-lg p-1.5">
                <input
                  type="color"
                  value={customBorder}
                  onChange={(e) => handleCustomColorChange('borderCard', e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[11px] text-slate-300 uppercase">{customBorder}</span>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Cor de Destaque</label>
              <div className="flex items-center gap-2 bg-[#10002B] border border-[#3C096C] rounded-lg p-1.5">
                <input
                  type="color"
                  value={customAccent}
                  onChange={(e) => handleCustomColorChange('accentPrimary', e.target.value)}
                  className="w-7 h-7 rounded border-0 cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[11px] text-slate-300 uppercase">{customAccent}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview Box */}
        <div 
          className="p-3.5 rounded-xl border space-y-1.5"
          style={{
            backgroundColor: currentTheme.bgCard,
            borderColor: currentTheme.borderCard
          }}
        >
          <span className="text-[10px] uppercase font-bold text-slate-400">Prévia em tempo real</span>
          <h5 className="font-bold text-white text-sm">Cartão de Demonstração</h5>
          <p className="text-slate-300 text-[11px]">
            As alterações são aplicadas e salvas automaticamente em todas as telas da aplicação.
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg shadow-purple-900/40 transition-all active:scale-95"
          >
            Concluir
          </button>
        </div>
      </div>
    </Modal>
  );
};
