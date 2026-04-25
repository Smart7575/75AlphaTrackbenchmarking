
import React, { useState } from 'react';
import { Snapshot } from '../types';

interface Props {
  onAdd: (s: Omit<Snapshot, 'id'>) => void;
  isInitial?: boolean;
}

const SnapshotForm: React.FC<Props> = ({ onAdd, isInitial }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    portfolioValue: '',
    capitalChange: '0',
    dowJones: '',
    sp500: '',
    nasdaq: '',
    aex: '',
    dax: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      date: formData.date,
      portfolioValue: parseFloat(formData.portfolioValue) || 0,
      capitalChange: parseFloat(formData.capitalChange) || 0,
      dowJones: parseFloat(formData.dowJones) || 0,
      sp500: parseFloat(formData.sp500) || 0,
      nasdaq: parseFloat(formData.nasdaq) || 0,
      aex: parseFloat(formData.aex) || 0,
      dax: parseFloat(formData.dax) || 0
    });
    setFormData(prev => ({ 
      ...prev, 
      portfolioValue: '', 
      capitalChange: '0',
      dowJones: '', 
      sp500: '', 
      nasdaq: '', 
      aex: '', 
      dax: '' 
    }));
  };

  const inputClass = "w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all mono placeholder:text-zinc-700";
  const labelClass = "block text-[10px] uppercase font-bold text-zinc-500 mb-1.5 tracking-wider";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>Snapshot Date</label>
        <input 
          type="date" 
          value={formData.date}
          onChange={e => setFormData({ ...formData, date: e.target.value })}
          className={inputClass}
          required 
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className={labelClass}>Current Portfolio Value (EUR)</label>
          <input 
            type="number" 
            placeholder="e.g. 105432,12"
            value={formData.portfolioValue}
            onChange={e => setFormData({ ...formData, portfolioValue: e.target.value })}
            className={`${inputClass} text-emerald-500 border-emerald-500/20`}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>Dow Jones</label>
          <input 
            type="number" 
            placeholder="Quote"
            value={formData.dowJones}
            onChange={e => setFormData({ ...formData, dowJones: e.target.value })}
            className={inputClass}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>S&P 500</label>
          <input 
            type="number" 
            placeholder="Quote"
            value={formData.sp500}
            onChange={e => setFormData({ ...formData, sp500: e.target.value })}
            className={inputClass}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>Nasdaq</label>
          <input 
            type="number" 
            placeholder="Quote"
            value={formData.nasdaq}
            onChange={e => setFormData({ ...formData, nasdaq: e.target.value })}
            className={inputClass}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>AEX</label>
          <input 
            type="number" 
            placeholder="Quote"
            value={formData.aex}
            onChange={e => setFormData({ ...formData, aex: e.target.value })}
            className={inputClass}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>DAX</label>
          <input 
            type="number" 
            placeholder="Quote"
            value={formData.dax}
            onChange={e => setFormData({ ...formData, dax: e.target.value })}
            className={inputClass}
            required 
            step="0.01"
          />
        </div>

        <div>
          <label className={labelClass}>Capital Change (In/Out)</label>
          <input 
            type="number" 
            placeholder={isInitial ? "Total Deposit" : "+ Deposit, - Withdraw"}
            value={formData.capitalChange}
            onChange={e => setFormData({ ...formData, capitalChange: e.target.value })}
            className={`${inputClass} text-blue-400 border-blue-500/20`}
            step="0.01"
          />
        </div>
      </div>

      <button 
        type="submit"
        className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] active:scale-95 flex items-center justify-center space-x-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        <span className="mono uppercase tracking-tighter">Commit Snapshot</span>
      </button>
    </form>
  );
};

export default SnapshotForm;
