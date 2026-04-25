
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { PerformanceMetric } from '../types';
import { INDEX_METADATA } from '../constants';

interface Props {
  data: PerformanceMetric[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0a0a0a] border border-zinc-800 p-4 rounded-xl shadow-2xl backdrop-blur-md">
        <p className="text-zinc-400 text-xs font-bold mb-3 mono">{label}</p>
        <div className="space-y-2">
          {payload.sort((a: any, b: any) => b.value - a.value).map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="text-zinc-300 text-xs font-medium">{entry.name}</span>
              </div>
              <span className={`text-xs mono font-bold ${entry.value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {entry.value >= 0 ? '+' : ''}{entry.value.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const PerformanceChart: React.FC<Props> = ({ data }) => {
  if (data.length === 0) return (
    <div className="flex items-center justify-center h-full text-zinc-600 mono text-sm">
      No snapshot data available for charting...
    </div>
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#18181b" vertical={false} />
        <XAxis 
          dataKey="date" 
          stroke="#52525b" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          tickMargin={10}
          mono
        />
        <YAxis 
          stroke="#52525b" 
          fontSize={10} 
          tickLine={false} 
          axisLine={false} 
          tickFormatter={(val) => `${val}%`}
          mono
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          verticalAlign="top" 
          height={36} 
          iconType="circle"
          wrapperStyle={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'JetBrains Mono', paddingBottom: '20px' }}
        />
        
        {INDEX_METADATA.map((idx) => (
          <Line
            key={idx.key}
            name={idx.label}
            type="monotone"
            dataKey={idx.key}
            stroke={idx.color}
            strokeWidth={idx.key === 'portfolio' ? 3 : 2}
            dot={idx.key === 'portfolio' ? { r: 4, strokeWidth: 2, fill: '#050505' } : false}
            activeDot={{ r: 6, strokeWidth: 0 }}
            animationDuration={1500}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PerformanceChart;
