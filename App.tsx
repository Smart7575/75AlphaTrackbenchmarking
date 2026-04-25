
import React, { useState, useEffect, useMemo } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  addDoc, 
  deleteDoc, 
  updateDoc,
  doc,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { Snapshot, PerformanceMetric } from './types';
import BenchmarksTab from './components/BenchmarksTab';
import HistoryTab from './components/HistoryTab';
import DashboardHeader from './components/DashboardHeader';
import Login from './components/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history'>('dashboard');

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) {
      setSnapshots([]);
      return;
    }

    setDataLoading(true);
    const benchmarksRef = collection(db, 'users', user.uid, 'benchmarks');
    const q = query(benchmarksRef, orderBy('date', 'asc'));

    const unsubscribeData = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Snapshot[];
      setSnapshots(data);
      setDataLoading(false);
    }, (error) => {
      console.error("Error fetching benchmarks:", error);
      setDataLoading(false);
    });

    return () => unsubscribeData();
  }, [user]);

  const addSnapshot = async (newSnapshot: Omit<Snapshot, 'id'>) => {
    if (!user) return;
    try {
      const benchmarksRef = collection(db, 'users', user.uid, 'benchmarks');
      await addDoc(benchmarksRef, {
        ...newSnapshot,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding snapshot:", error);
    }
  };

  const updateSnapshot = async (id: string, updatedFields: Partial<Snapshot>) => {
    if (!user) return;
    try {
      // Security rules only allow specific fields to be updated. 
      // id and createdAt must be stripped from the update payload.
      const { id: _, createdAt: __, ...cleanFields } = updatedFields as any;
      const snapshotDocRef = doc(db, 'users', user.uid, 'benchmarks', id);
      await updateDoc(snapshotDocRef, cleanFields);
    } catch (error) {
      console.error("Error updating snapshot:", error);
    }
  };

  const deleteSnapshot = async (id: string) => {
    if (!user) return;
    try {
      const snapshotDocRef = doc(db, 'users', user.uid, 'benchmarks', id);
      await deleteDoc(snapshotDocRef);
    } catch (error) {
      console.error("Error deleting snapshot:", error);
    }
  };

  const performanceData: PerformanceMetric[] = useMemo(() => {
    if (snapshots.length === 0) return [];
    
    const sorted = [...snapshots].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const base = sorted[0];
    
    let runningNetInvested = 0;

    return sorted.map((s, idx) => {
      const currentVal = s.portfolioValue ?? 0;
      const capChange = s.capitalChange ?? 0;

      if (idx === 0 && capChange === 0) {
        runningNetInvested = currentVal;
      } else {
        runningNetInvested += capChange;
      }

      const denominator = runningNetInvested || 1;

      return {
        date: new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        timestamp: new Date(s.date).getTime(),
        portfolio: ((currentVal - runningNetInvested) / denominator) * 100,
        dowJones: (((s.dowJones ?? 0) - (base.dowJones ?? 0)) / (base.dowJones || 1)) * 100,
        sp500: (((s.sp500 ?? 0) - (base.sp500 ?? 0)) / (base.sp500 || 1)) * 100,
        nasdaq: (((s.nasdaq ?? 0) - (base.nasdaq ?? 0)) / (base.nasdaq || 1)) * 100,
        aex: (((s.aex ?? 0) - (base.aex ?? 0)) / (base.aex || 1)) * 100,
        dax: (((s.dax ?? 0) - (base.dax ?? 0)) / (base.dax || 1)) * 100,
        netInvested: runningNetInvested
      };
    });
  }, [snapshots]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-zinc-100 font-sans">
      <DashboardHeader 
        userEmail={user.email} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      <main className="flex-1 overflow-y-auto pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {dataLoading && snapshots.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="w-8 h-8 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                <span className="text-zinc-500 mono text-xs uppercase tracking-widest">Fetching Cloud History...</span>
             </div>
          ) : (
            <>
              {activeTab === 'dashboard' ? (
                <BenchmarksTab 
                  snapshots={snapshots} 
                  performanceData={performanceData}
                  onAdd={addSnapshot}
                />
              ) : (
                <HistoryTab 
                  snapshots={snapshots} 
                  performanceData={performanceData}
                  onUpdate={updateSnapshot}
                  onDelete={deleteSnapshot}
                />
              )}
            </>
          )}
        </div>
      </main>
      <footer className="border-t border-zinc-900 py-4 text-center text-zinc-600 text-xs mono uppercase tracking-tighter">
        &copy; 2024 AlphaTrack Performance Engine • v1.22.1-Maintenance
      </footer>
    </div>
  );
};

export default App;
