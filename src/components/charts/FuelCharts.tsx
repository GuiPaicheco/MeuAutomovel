import React from 'react';
import { FuelAnalysisStats } from '../../domain/fuelCalculator';

interface FuelChartsProps {
  stats: FuelAnalysisStats;
  type: 'consumo' | 'custo' | 'gastos';
}

export const FuelCharts: React.FC<FuelChartsProps> = ({ stats, type }) => {
  const history = stats.history_by_month;

  if (type === 'consumo') {
    // Line chart for km/L
    const values = history.map(h => h.avg_consumption);
    const minVal = Math.min(...values, 7.0) - 1;
    const maxVal = Math.max(...values, 12.0) + 1;
    const range = maxVal - minVal;

    const points = history.map((h, i) => {
      const x = (i / (history.length - 1)) * 260 + 20;
      const y = 130 - ((h.avg_consumption - minVal) / range) * 90;
      return { x, y, label: h.month_label, val: h.avg_consumption };
    });

    const pathData = points.reduce((acc, p, i) => 
      i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, ''
    );

    return (
      <div className="w-full bg-[#101726] border border-[#1E2A3E] rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-xs text-slate-400">Consumo médio (km/L)</div>
            <div className="text-xl font-bold text-white tracking-tight">{stats.average_km_per_liter.toFixed(1)} km/L</div>
          </div>
          <span className="text-[11px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
            Histórico 6 meses
          </span>
        </div>

        <div className="relative w-full h-36 mt-3">
          <svg viewBox="0 0 300 150" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="lineGreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            <line x1="20" y1="40" x2="280" y2="40" stroke="#1E293B" strokeDasharray="3,3" strokeWidth="1" />
            <line x1="20" y1="85" x2="280" y2="85" stroke="#1E293B" strokeDasharray="3,3" strokeWidth="1" />
            <line x1="20" y1="130" x2="280" y2="130" stroke="#1E293B" strokeWidth="1" />

            {/* Area fill */}
            <path
              d={`${pathData} L 280 130 L 20 130 Z`}
              fill="url(#lineGreenGrad)"
            />

            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Data Dots & Labels */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="4" fill="#10B981" stroke="#0F172A" strokeWidth="2" />
                <text x={p.x} y={p.y - 8} textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">
                  {p.val}
                </text>
                <text x={p.x} y={145} textAnchor="middle" fill="#94A3B8" fontSize="10">
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'custo') {
    // Line chart for R$/km
    const values = history.map(h => h.avg_cost_km);
    const minVal = 0.40;
    const maxVal = 0.80;
    const range = maxVal - minVal;

    const points = history.map((h, i) => {
      const x = (i / (history.length - 1)) * 260 + 20;
      const y = 130 - ((h.avg_cost_km - minVal) / range) * 90;
      return { x, y, label: h.month_label, val: h.avg_cost_km };
    });

    const pathData = points.reduce((acc, p, i) => 
      i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, ''
    );

    return (
      <div className="w-full bg-[#101726] border border-[#1E2A3E] rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-xs text-slate-400">Custo médio por km</div>
            <div className="text-xl font-bold text-white tracking-tight">R$ {stats.average_cost_per_km.toFixed(2)}</div>
          </div>
          <span className="text-[11px] px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-medium">
            R$/km
          </span>
        </div>

        <div className="relative w-full h-36 mt-3">
          <svg viewBox="0 0 300 150" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="lineBlueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid */}
            <line x1="20" y1="40" x2="280" y2="40" stroke="#1E293B" strokeDasharray="3,3" strokeWidth="1" />
            <line x1="20" y1="85" x2="280" y2="85" stroke="#1E293B" strokeDasharray="3,3" strokeWidth="1" />
            <line x1="20" y1="130" x2="280" y2="130" stroke="#1E293B" strokeWidth="1" />

            {/* Area */}
            <path
              d={`${pathData} L 280 130 L 20 130 Z`}
              fill="url(#lineBlueGrad)"
            />

            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Points */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="4" fill="#3B82F6" stroke="#0F172A" strokeWidth="2" />
                <text x={p.x} y={p.y - 8} textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600">
                  {p.val.toFixed(2)}
                </text>
                <text x={p.x} y={145} textAnchor="middle" fill="#94A3B8" fontSize="10">
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  // Bar chart for Gastos com combustível (30 dias)
  const maxSpent = Math.max(...history.map(h => h.total_spent), 500);

  return (
    <div className="w-full bg-[#101726] border border-[#1E2A3E] rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-xs text-slate-400">Gasto com combustível (30 dias)</div>
          <div className="text-xl font-bold text-white tracking-tight">R$ {stats.total_spent_30d.toFixed(2)}</div>
        </div>
        <span className="text-[11px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
          {stats.total_liters_30d.toFixed(1)} Litros
        </span>
      </div>

      <div className="flex items-end justify-between h-36 gap-2 mt-4 px-2 pt-6 pb-4 bg-[#0A0F1A] rounded-lg border border-[#172233]">
        {history.map((h, idx) => {
          const heightPercent = Math.min(100, Math.max(15, (h.total_spent / maxSpent) * 100));
          const isLatest = idx === history.length - 1;

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div 
                className={`w-full rounded-t transition-all duration-500 ${
                  isLatest ? 'bg-gradient-to-t from-emerald-600 to-emerald-400' : 'bg-slate-700/60 hover:bg-slate-600'
                }`}
                style={{ height: `${heightPercent}%` }}
              />
              <span className="text-[10px] text-slate-400 font-medium">{h.month_label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
