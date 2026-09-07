import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Modal } from '../components/ui/Modal';
import { FIESTA_MANUAL_SECTIONS } from '../db/manualDatabase';
import { FIESTA_FUSES } from '../db/fusesDatabase';
import { FIESTA_DASHBOARD_LIGHTS } from '../db/dashboardLightsDatabase';
import { FIESTA_QUICK_GUIDES } from '../db/quickGuidesDatabase';
import { searchManualOffline, SearchResultItem } from '../domain/manualSearch';
import { FuseItem, DashboardLight, QuickGuide, ManualSection } from '../domain/types';
import { 
  Search, 
  BookOpen, 
  Zap, 
  AlertTriangle, 
  Book, 
  Car, 
  Gauge, 
  Wrench, 
  Sliders, 
  ShieldAlert, 
  ChevronRight, 
  CheckCircle2, 
  AlertOctagon, 
  ExternalLink,
  Flame,
  Info
} from 'lucide-react';

export const ManualView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'manual' | 'fusiveis' | 'luzes' | 'guias'>('manual');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Fuses box location subtab
  const [fuseBoxLocation, setFuseBoxLocation] = useState<'engine' | 'cabin' | 'battery'>('engine');
  const [selectedFuse, setSelectedFuse] = useState<FuseItem>(FIESTA_FUSES.find(f => f.number === 7 && f.box_location === 'engine') || FIESTA_FUSES[0]);

  // Guides category filter
  const [guideCategory, setGuideCategory] = useState<string>('Todos');
  const [selectedGuide, setSelectedGuide] = useState<QuickGuide | null>(null);

  // Selected Manual Section Modal
  const [selectedSection, setSelectedSection] = useState<ManualSection | null>(null);
  const [showFullManualModal, setShowFullManualModal] = useState(false);

  // Selected Warning Light Modal
  const [selectedLight, setSelectedLight] = useState<DashboardLight | null>(null);

  const searchResults = searchManualOffline(searchQuery);

  const filteredFuses = FIESTA_FUSES.filter(f => f.box_location === fuseBoxLocation);

  const filteredGuides = FIESTA_QUICK_GUIDES.filter(g => {
    if (guideCategory === 'Todos') return true;
    return g.category === guideCategory;
  });

  const getManualIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car': return Car;
      case 'Gauge': return Gauge;
      case 'Wrench': return Wrench;
      case 'AlertTriangle': return AlertTriangle;
      case 'Zap': return Zap;
      default: return BookOpen;
    }
  };

  const handleSelectSearchResult = (res: SearchResultItem) => {
    if (res.type === 'manual_section') {
      const section = FIESTA_MANUAL_SECTIONS.find(s => s.id === res.target_id);
      if (section) setSelectedSection(section);
    } else if (res.type === 'fuse') {
      const fuse = FIESTA_FUSES.find(f => f.id === res.target_id);
      if (fuse) {
        setFuseBoxLocation(fuse.box_location);
        setSelectedFuse(fuse);
        setActiveTab('fusiveis');
      }
    } else if (res.type === 'light') {
      const light = FIESTA_DASHBOARD_LIGHTS.find(l => l.id === res.target_id);
      if (light) setSelectedLight(light);
    } else if (res.type === 'guide') {
      const guide = FIESTA_QUICK_GUIDES.find(g => g.id === res.target_id);
      if (guide) setSelectedGuide(guide);
    }
  };

  return (
    <div className="min-h-screen bg-[#070B11] text-slate-100 pb-24 select-none">
      <Header 
        title="Manual & Guias" 
        subtitle="Conhecimento técnico, fusíveis e luzes de advertência"
      />

      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar no manual (ex: fusível do rádio, óleo, luzes)"
            className="w-full bg-[#101726] border border-[#1E293B] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:border-emerald-500 outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Limpar
            </button>
          )}
        </div>

        {/* Search Results Dropdown/List */}
        {searchQuery.trim().length >= 2 && (
          <div className="fiesta-card p-3 space-y-2 max-h-80 overflow-y-auto no-scrollbar animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 px-1">
              <span>Resultados da busca ({searchResults.length})</span>
            </div>

            {searchResults.length === 0 ? (
              <p className="text-xs text-slate-400 py-3 text-center">
                Nenhum termo encontrado. Tente buscar por "fusível", "óleo", "pressão", "luz" ou "bateria".
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {searchResults.map((res) => (
                  <div
                    key={res.id}
                    onClick={() => handleSelectSearchResult(res)}
                    className="p-2.5 bg-[#0A0F1A] border border-[#172233] rounded-lg cursor-pointer hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-emerald-400 uppercase font-semibold">
                        {res.category}
                      </span>
                      {res.badge && (
                        <span className="text-[9px] px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded font-mono">
                          {res.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-white mt-0.5">{res.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{res.snippet}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4 Main Tabs */}
        <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B] overflow-x-auto no-scrollbar">
          {[
            { id: 'manual', label: 'Manual', icon: BookOpen },
            { id: 'fusiveis', label: 'Fusíveis', icon: Zap },
            { id: 'luzes', label: 'Painel', icon: AlertOctagon },
            { id: 'guias', label: 'Guias', icon: Wrench },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 min-w-[70px] py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                  isActive ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Manual Principal */}
        {activeTab === 'manual' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {/* Grid 2x3 on mobile, 3/4 on tablet */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {FIESTA_MANUAL_SECTIONS.map((sec) => {
                const Icon = getManualIcon(sec.icon);
                return (
                  <div
                    key={sec.id}
                    onClick={() => setSelectedSection(sec)}
                    className="fiesta-card p-3.5 flex flex-col justify-between cursor-pointer hover:border-slate-600 transition-all active:scale-[0.98] min-h-[105px]"
                  >
                    <div>
                      <div className="p-2 bg-slate-800/80 rounded-lg text-emerald-400 w-fit mb-2">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold text-white tracking-tight">
                        {sec.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                        {sec.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA: Abrir manual completo */}
            <button
              onClick={() => setShowFullManualModal(true)}
              className="w-full py-3 bg-[#101726] border border-[#1E293B] hover:border-emerald-500/50 rounded-xl text-xs font-bold text-slate-200 flex items-center justify-center gap-2 active:scale-98 transition-all"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Abrir manual completo indexado</span>
            </button>
          </div>
        )}

        {/* Tab 2: Mapa de Fusíveis (Screen 9) */}
        {activeTab === 'fusiveis' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            {/* Subtabs de Localização */}
            <div className="flex bg-[#101726] p-1 rounded-xl border border-[#1E293B]">
              <button
                onClick={() => setFuseBoxLocation('engine')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  fuseBoxLocation === 'engine' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Motor
              </button>
              <button
                onClick={() => setFuseBoxLocation('cabin')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  fuseBoxLocation === 'cabin' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Interna (Porta-luvas)
              </button>
              <button
                onClick={() => setFuseBoxLocation('battery')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  fuseBoxLocation === 'battery' ? 'bg-emerald-500 text-white' : 'text-slate-400'
                }`}
              >
                Bateria
              </button>
            </div>

            {/* Visual Fuse Box Matrix */}
            <div className="fiesta-card p-4 space-y-3 bg-[#0A0E17]">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Diagrama da Caixa de Fusíveis</span>
                <span className="text-[10px] text-emerald-400">Toque para detalhes</span>
              </div>

              {/* Grid representation */}
              <div className="grid grid-cols-6 gap-2 bg-[#05080E] p-3 rounded-xl border border-slate-800">
                {filteredFuses.map((fuse) => {
                  const isSelected = selectedFuse?.id === fuse.id;
                  return (
                    <button
                      key={fuse.id}
                      onClick={() => setSelectedFuse(fuse)}
                      className={`h-11 rounded-lg flex flex-col items-center justify-center font-bold text-xs transition-all relative ${
                        isSelected 
                          ? 'ring-2 ring-emerald-400 scale-105 shadow-lg' 
                          : 'opacity-85 hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: fuse.rating_amps >= 30 ? '#DC2626' : fuse.rating_amps >= 20 ? '#D97706' : fuse.rating_amps >= 15 ? '#2563EB' : '#16A34A',
                        color: '#FFFFFF'
                      }}
                    >
                      <span className="text-[11px] leading-tight">{fuse.number}</span>
                      <span className="text-[8px] opacity-90">{fuse.rating_amps}A</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Fuse Detail Card (Screen 9 detail) */}
            {selectedFuse && (
              <div className="fiesta-card p-4 space-y-2 border-emerald-500/40 bg-[#0E1524]">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-white text-base shadow-md"
                      style={{
                        backgroundColor: selectedFuse.rating_amps >= 30 ? '#DC2626' : selectedFuse.rating_amps >= 20 ? '#D97706' : selectedFuse.rating_amps >= 15 ? '#2563EB' : '#16A34A'
                      }}
                    >
                      {selectedFuse.number.toString().padStart(2, '0')}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-emerald-400 font-mono">
                        {selectedFuse.rating_amps} A
                      </span>
                      <h4 className="text-sm font-bold text-white leading-tight">
                        {selectedFuse.circuit_name}
                      </h4>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pt-1 leading-relaxed">
                  {selectedFuse.description}
                </p>

                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span>Local: <strong>{fuseBoxLocation === 'engine' ? 'Compartimento do Motor' : fuseBoxLocation === 'cabin' ? 'Atrás do Porta-Luvas' : 'Polo da Bateria'}</strong></span>
                  <span className="text-amber-400">Nunca substitua por amperagem diferente</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Dicionário do Painel */}
        {activeTab === 'luzes' && (
          <div className="space-y-2.5 animate-in fade-in duration-200">
            {FIESTA_DASHBOARD_LIGHTS.map((light) => {
              const getLightColor = (color: string) => {
                switch (color) {
                  case 'red': return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
                  case 'amber': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
                  case 'blue': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
                  default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
                }
              };

              return (
                <div
                  key={light.id}
                  onClick={() => setSelectedLight(light)}
                  className="fiesta-card p-3.5 cursor-pointer hover:border-slate-600 transition-colors flex items-start gap-3"
                >
                  <div className={`p-2.5 rounded-xl border flex-shrink-0 ${getLightColor(light.color)}`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white truncate">{light.name}</h4>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                        light.severity === 'URGENTE' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' :
                        light.severity === 'ATENÇÃO' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                        'bg-blue-500/10 text-blue-400 border-blue-500/30'
                      }`}>
                        {light.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 line-clamp-2 mt-1">
                      {light.meaning}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 4: Guias Rápidos (Screen 10) */}
        {activeTab === 'guias' && (
          <div className="space-y-3 animate-in fade-in duration-200">
            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {['Todos', 'Manutenção', 'Emergências', 'Dicas'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGuideCategory(cat)}
                  className={`px-3 py-1 text-xs rounded-full whitespace-nowrap transition-colors ${
                    guideCategory === cat
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold'
                      : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Guides List */}
            <div className="space-y-2.5">
              {filteredGuides.map((guide) => (
                <div
                  key={guide.id}
                  onClick={() => setSelectedGuide(guide)}
                  className="fiesta-card p-3.5 flex items-center justify-between cursor-pointer hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-800/90 text-emerald-400 rounded-xl flex-shrink-0">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{guide.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{guide.thumbnail_desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal: Detalhes de Seção do Manual */}
      <Modal
        isOpen={!!selectedSection}
        onClose={() => setSelectedSection(null)}
        title={selectedSection?.title || 'Manual'}
        subtitle={selectedSection?.page_range}
      >
        <div className="space-y-4 text-xs text-slate-200">
          <p className="leading-relaxed bg-[#0A0F1A] p-3 rounded-lg border border-slate-800">
            {selectedSection?.content}
          </p>

          {selectedSection?.subsections?.map((sub) => (
            <div key={sub.id} className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white">{sub.title}</h4>
                <span className="text-[10px] text-slate-400 font-mono">Pág. {sub.page}</span>
              </div>
              <p className="leading-relaxed text-slate-300">{sub.text}</p>
              {sub.warnings && sub.warnings.map((w, idx) => (
                <div key={idx} className="p-2 bg-amber-500/10 border border-amber-500/30 rounded text-amber-300 text-[11px] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{w}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal: Detalhes do Guia Rápido */}
      <Modal
        isOpen={!!selectedGuide}
        onClose={() => setSelectedGuide(null)}
        title={selectedGuide?.title || 'Guia Rápido'}
        subtitle={selectedGuide?.manual_reference}
      >
        <div className="space-y-4 text-xs">
          {/* Location & Tools */}
          <div className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl space-y-2">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Onde fica</span>
              <p className="text-xs text-white font-medium mt-0.5">{selectedGuide?.location}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">O que você vai precisar</span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {selectedGuide?.tools_needed.map((tool, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md text-[11px]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-white block">Passo a Passo</span>
            {selectedGuide?.steps.map((step, idx) => (
              <div key={idx} className="p-2.5 bg-[#0A0F1A] border border-slate-800 rounded-lg flex items-start gap-2.5 text-slate-200">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>

          {/* Precautions */}
          {selectedGuide?.precautions && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-1 text-amber-300">
              <span className="font-bold flex items-center gap-1 text-xs">
                <AlertTriangle className="w-3.5 h-3.5" /> Cuidados Importantes
              </span>
              {selectedGuide.precautions.map((p, idx) => (
                <p key={idx} className="text-[11px] leading-relaxed">• {p}</p>
              ))}
            </div>
          )}
        </div>
      </Modal>

      {/* Modal: Detalhes da Luz do Painel */}
      <Modal
        isOpen={!!selectedLight}
        onClose={() => setSelectedLight(null)}
        title={selectedLight?.name || 'Aviso do Painel'}
        subtitle={`Gravidade: ${selectedLight?.severity} • Pág. ${selectedLight?.manual_page}`}
      >
        <div className="space-y-3 text-xs">
          <div className="p-3 bg-[#0A0F1A] border border-[#172233] rounded-xl space-y-1.5">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Significado</span>
            <p className="text-slate-200 leading-relaxed">{selectedLight?.meaning}</p>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-1.5 text-emerald-300">
            <span className="text-[10px] uppercase font-bold text-emerald-400 block">Ação Recomendada</span>
            <p className="leading-relaxed">{selectedLight?.action_recommended}</p>
          </div>

          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl space-y-1.5 text-rose-300">
            <span className="text-[10px] uppercase font-bold text-rose-400 block">Quando parar</span>
            <p className="leading-relaxed">{selectedLight?.when_to_stop}</p>
          </div>
        </div>
      </Modal>

      {/* Modal: Manual Completo */}
      <Modal
        isOpen={showFullManualModal}
        onClose={() => setShowFullManualModal(false)}
        title="Manual Completo do Ford Fiesta"
        subtitle="Versão 2014 SE 1.6 TiVCT Flex Automático 5P"
      >
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-300">
            <p className="font-semibold">Base técnica integral indexada offline no dispositivo.</p>
            <p className="text-[11px] mt-0.5">Todas as seções operacionais, fluidos, fusíveis e especificações estão prontas para consulta instantânea.</p>
          </div>

          {FIESTA_MANUAL_SECTIONS.map((sec) => (
            <div key={sec.id} className="p-3 bg-[#0A0F1A] border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white">{sec.title}</h4>
                <span className="text-[10px] text-emerald-400 font-mono">{sec.page_range}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">{sec.content}</p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};
