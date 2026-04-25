
import React, { useState } from 'react';
import { Snapshot, PerformanceMetric } from '../types';

interface Props {
  snapshots: Snapshot[];
  performanceData: PerformanceMetric[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updatedFields: Partial<Snapshot>) => void;
}

const SnapshotTable: React.FC<Props> = ({ snapshots, performanceData, onDelete, onUpdate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Snapshot>>({});

  const startEditing = (s: Snapshot) => {
    setEditingId(s.id);
    setEditValues({ ...s });
  };

  const handleSave = () => {
    if (editingId) {
      onUpdate(editingId, editValues);
      setEditingId(null);
    }
  };

  const handleChange = (field: keyof Snapshot, value: string) => {
    setEditValues(prev => ({
      ...prev,
      [field]: field === 'date' ? value : parseFloat(value) || 0
    }));
  };

  if (snapshots.length === 0) return (
    <div className="text-zinc-600 text-sm mono py-8 text-center border-2 border-dashed border-zinc-900 rounded-xl">
      No records found. Commit your first snapshot to begin tracking.
    </div>
  );

  const inputStyle = "bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-xs text-white w-full mono focus:ring-1 focus:ring-emerald-500/50 outline-none";

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-zinc-800 text-zinc-500 uppercase text-[10px] tracking-widest font-bold">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3 text-right">Value (EUR)</th>
            <th className="px-4 py-3 text-right">+/- Capital</th>
            <th className="px-4 py-3 text-right">Net Invested</th>
            <th className="px-4 py-3 text-right">Dow Jones</th>
            <th className="px-4 py-3 text-right">S&P 500</th>
            <th className="px-4 py-3 text-right">Nasdaq</th>
            <th className="px-4 py-3 text-right">AEX</th>
            <th className="px-4 py-3 text-right">DAX</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-900">
          {snapshots.map((s, idx) => {
            const isEditing = editingId === s.id;
            const perf = performanceData[idx];
            
            // Helper for safe toLocaleString
            const safeFormat = (val: number | undefined | null) => (val ?? 0).toLocaleString();
            const capChange = s.capitalChange ?? 0;

            return (
              <tr key={s.id} className="hover:bg-zinc-800/30 transition-colors group">
                <td className="px-4 py-4 text-sm font-medium text-zinc-300 mono">
                  {isEditing ? (
                    <input 
                      type="date" 
                      value={editValues.date || ''} 
                      onChange={e => handleChange('date', e.target.value)}
                      className={inputStyle}
                    />
                  ) : s.date}
                </td>
                <td className="px-4 py-4 text-sm text-right text-emerald-400 font-bold mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.portfolioValue ?? 0} 
                      onChange={e => handleChange('portfolioValue', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : `€${safeFormat(s.portfolioValue)}`}
                </td>
                <td className="px-4 py-4 text-sm text-right text-blue-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.capitalChange ?? 0} 
                      onChange={e => handleChange('capitalChange', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : (capChange !== 0 ? `${capChange > 0 ? '+' : ''}€${safeFormat(capChange)}` : '—')}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-500 mono">
                  {perf ? `€${safeFormat(perf.netInvested)}` : '—'}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.dowJones ?? 0} 
                      onChange={e => handleChange('dowJones', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : safeFormat(s.dowJones)}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.sp500 ?? 0} 
                      onChange={e => handleChange('sp500', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : safeFormat(s.sp500)}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.nasdaq ?? 0} 
                      onChange={e => handleChange('nasdaq', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : safeFormat(s.nasdaq)}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.aex ?? 0} 
                      onChange={e => handleChange('aex', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : safeFormat(s.aex)}
                </td>
                <td className="px-4 py-4 text-sm text-right text-zinc-400 mono">
                  {isEditing ? (
                    <input 
                      type="number" 
                      value={editValues.dax ?? 0} 
                      onChange={e => handleChange('dax', e.target.value)}
                      className={`${inputStyle} text-right`}
                    />
                  ) : safeFormat(s.dax)}
                </td>
                <td className="px-4 py-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    {isEditing ? (
                      <>
                        <button 
                          onClick={handleSave}
                          className="p-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded transition-all"
                          title="Save Changes"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => setEditingId(null)}
                          className="p-1.5 text-zinc-500 hover:bg-zinc-500/10 rounded transition-all"
                          title="Cancel"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => startEditing(s)}
                          className="p-2 text-zinc-600 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all"
                          title="Edit Snapshot"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => onDelete(s.id)}
                          className="p-2 text-zinc-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          title="Delete Snapshot"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SnapshotTable;
