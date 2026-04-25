
import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

interface Props {
  userEmail: string | null;
  activeTab: 'dashboard' | 'history';
  onTabChange: (tab: 'dashboard' | 'history') => void;
}

const DashboardHeader: React.FC<Props> = ({ userEmail, activeTab, onTabChange }) => {
  const handleLogout = () => signOut(auth);

  return (
    <header className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white uppercase italic mono">AlphaTrack</span>
            </div>

            <nav className="hidden md:flex items-center space-x-1">
              <button 
                onClick={() => onTabChange('dashboard')}
                className={`px-4 py-2 text-xs font-bold uppercase mono tracking-widest rounded-lg transition-all ${
                  activeTab === 'dashboard' 
                    ? 'text-emerald-400 bg-emerald-500/10' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                }`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => onTabChange('history')}
                className={`px-4 py-2 text-xs font-bold uppercase mono tracking-widest rounded-lg transition-all ${
                  activeTab === 'history' 
                    ? 'text-emerald-400 bg-emerald-500/10' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50'
                }`}
              >
                History
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-6">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-zinc-500 text-[10px] mono uppercase leading-none mb-1">Session Node</span>
              <span className="text-zinc-300 text-xs mono leading-none">{userEmail}</span>
            </div>
            
            <div className="h-8 w-[1px] bg-zinc-800 hidden md:block"></div>

            <button 
              onClick={handleLogout}
              className="text-zinc-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-all flex items-center space-x-2"
              title="Logout"
            >
              <span className="text-[10px] font-bold uppercase mono hidden md:inline">Exit</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
