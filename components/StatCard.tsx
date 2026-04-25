
import React from 'react';

interface Props {
  label: string;
  value: string;
  subText?: string; // Corrected from sub to subText for clarity
  sub?: string;
  color: 'emerald' | 'blue' | 'purple' | 'zinc' | 'red';
  trend?: 'up' | 'down';
}

const StatCard: React.FC<Props> = ({ label, value, sub, color, trend }) => {
  const colorMap = {
    emerald: 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5',
    blue: 'text-blue-500 border-blue-500/20 bg-blue-500/5',
    purple: 'text-purple-500 border-purple-500/20 bg-purple-500/5',
    zinc: 'text-zinc-100 border-zinc-800 bg-zinc-900/40',
    red: 'text-red-500 border-red-500/20 bg-red-500/5'
  };

  return (
    <div className={`border p-6 rounded-2xl ${colorMap[color]} backdrop-blur-sm transition-all hover:scale-[1.02] cursor-default`}>
      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold tracking-tight mono">{value}</h3>
        {trend && (
          <span className={`flex items-center text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
            {trend === 'up' ? (
              <svg className="w-4 h-4 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            ) : (
              <svg className="w-4 h-4 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
            ALPHA
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-zinc-500 mono">{sub}</p>
    </div>
  );
};

export default StatCard;
