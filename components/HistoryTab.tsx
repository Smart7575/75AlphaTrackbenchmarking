
import React from 'react';
import { Snapshot, PerformanceMetric } from '../types';
import SnapshotTable from './SnapshotTable';

interface Props {
  snapshots: Snapshot[];
  performanceData: PerformanceMetric[];
  onUpdate: (id: string, updatedFields: Partial<Snapshot>) => void;
  onDelete: (id: string) => void;
}

const HistoryTab: React.FC<Props> = ({ snapshots, performanceData, onUpdate, onDelete }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-6">Snapshot History</h2>
        <SnapshotTable 
          snapshots={snapshots} 
          performanceData={performanceData} 
          onDelete={onDelete} 
          onUpdate={onUpdate} 
        />
      </div>
    </div>
  );
};

export default HistoryTab;
