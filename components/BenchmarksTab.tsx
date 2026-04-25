
import React from 'react';
import { Snapshot, PerformanceMetric } from '../types';
import SnapshotForm from './SnapshotForm';
import PerformanceChart from './PerformanceChart';
import MutationChart from './MutationChart';
import StatCard from './StatCard';

interface Props {
  snapshots: Snapshot[];
  performanceData: PerformanceMetric[];
  onAdd: (s: Omit<Snapshot, 'id'>) => void;
}

const BenchmarksTab: React.FC<Props> = ({ snapshots, performanceData, onAdd }) => {
  const latestPerformance = performanceData[performanceData.length - 1];

  const getComparison = (key: keyof PerformanceMetric) => {
    if (!latestPerformance) return 0;
    return (latestPerformance[key] as number) || 0;
  };

  const getAlpha = () => {
    if (!latestPerformance) return 0;
    const portfolio = latestPerformance.portfolio || 0;
    const sp500 = latestPerformance.sp500 || 0;
    return portfolio - sp500;
  };

  const getTotalInvested = () => {
    if (!latestPerformance) return 0;
    return latestPerformance.netInvested || 0;
  };

  const getLatestValue = () => {
    if (snapshots.length === 0) return 0;
    return snapshots[snapshots.length - 1].portfolioValue ?? 0;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Cumulative Alpha" 
          value={`${getAlpha().toFixed(2)}%`} 
          sub="vs S&P 500" 
          color="emerald"
          trend={getAlpha() >= 0 ? 'up' : 'down'}
        />
        <StatCard 
          label="Portfolio Return" 
          value={`${getComparison('portfolio').toFixed(2)}%`} 
          sub="On Net Capital" 
          color="zinc"
          trend={getComparison('portfolio') >= 0 ? 'up' : 'down'}
        />
        <StatCard 
          label="Total Invested" 
          value={`€${getTotalInvested().toLocaleString()}`} 
          sub="Net Capital In/Out" 
          color="blue"
        />
        <StatCard 
          label="Account Value" 
          value={`€${getLatestValue().toLocaleString()}`} 
          sub="Latest Snapshot" 
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        <div className="lg:col-span-2">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white tracking-tight">Comparative Analytics</h2>
            </div>
            <div className="flex-1 min-h-[400px]">
              <PerformanceChart data={performanceData} />
            </div>
          </div>
        </div>

        <div>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl h-full flex flex-col">
            <h2 className="text-xl font-semibold text-white mb-6 tracking-tight">Period Mutation</h2>
            <div className="flex-1 min-h-[400px]">
              <MutationChart snapshots={snapshots} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-xl">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold text-white mb-6 tracking-tight">Log Terminal</h2>
          <SnapshotForm onAdd={onAdd} isInitial={snapshots.length === 0} />
        </div>
      </div>
    </div>
  );
};

export default BenchmarksTab;
