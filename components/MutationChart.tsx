
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  LabelList
} from 'recharts';
import { Snapshot } from '../types';
import { INDEX_METADATA } from '../constants';

interface Props {
  snapshots: Snapshot[];
}

const MutationChart: React.FC<Props> = ({ snapshots }) => {
  if (snapshots.length < 2) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-600 mono text-sm text-center px-4">
        Need at least two snapshots to calculate period mutation...
      </div>
    );
  }

  const last = snapshots[snapshots.length - 1];
  const penultimate = snapshots[snapshots.length - 2];

  const data = INDEX_METADATA.map(idx => {
    let mutation = 0;
    if (idx.key === 'portfolio') {
      const startValue = penultimate.portfolioValue || 1;
      const endValue = last.portfolioValue || 0;
      const capChange = last.capitalChange || 0;
      // Organic growth = (EndValue - CapitalChange) - StartValue
      mutation = ((endValue - capChange - startValue) / startValue) * 100;
    } else {
      const startValue = penultimate[idx.key as keyof Snapshot] as number || 1;
      const endValue = last[idx.key as keyof Snapshot] as number || 0;
      mutation = ((endValue - startValue) / startValue) * 100;
    }

    return {
      name: idx.label,
      value: mutation,
      color: idx.color
    };
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        layout="vertical" 
        margin={{ top: 5, right: 40, left: 40, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#18181b" horizontal={false} />
        <XAxis 
          type="number" 
          stroke="#52525b" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          tickFormatter={(val) => `${val}%`}
          mono
        />
        <YAxis 
          dataKey="name" 
          type="category" 
          stroke="#52525b" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          width={80}
          mono
        />
        <Tooltip 
          cursor={{ fill: '#18181b', opacity: 0.4 }}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-[#0a0a0a] border border-zinc-800 p-3 rounded-lg shadow-2xl backdrop-blur-md">
                  <p className="text-zinc-400 text-[10px] font-bold mb-1 mono uppercase tracking-wider">{data.name}</p>
                  <p className={`text-sm mono font-bold ${data.value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {data.value >= 0 ? '+' : ''}{data.value.toFixed(2)}%
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
          ))}
          <LabelList 
            dataKey="value" 
            position="right" 
            formatter={(val: number) => `${val >= 0 ? '+' : ''}${val.toFixed(2)}%`}
            style={{ fill: '#a1a1aa', fontSize: '10px', fontFamily: 'JetBrains Mono' }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MutationChart;
