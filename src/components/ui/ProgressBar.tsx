import React from 'react';

interface ProgressBarProps {
  percentage: number;
  color?: 'green' | 'amber' | 'red' | 'blue';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percentage,
  color = 'green',
  height = 'md',
  showLabel = false,
}) => {
  const clamped = Math.min(100, Math.max(0, percentage));

  const colorClasses = {
    green: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]',
    amber: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]',
    red: 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]',
    blue: 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]',
  };

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className="w-full flex items-center gap-2">
      <div className={`flex-1 bg-slate-800/80 rounded-full overflow-hidden ${heightClasses[height]} border border-slate-700/40`}>
        <div
          className={`${colorClasses[color]} ${heightClasses[height]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono text-slate-300 font-semibold min-w-[34px] text-right">
          {clamped}%
        </span>
      )}
    </div>
  );
};
