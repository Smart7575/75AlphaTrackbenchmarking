
export interface IndexData {
  dowJones: number;
  sp500: number;
  nasdaq: number;
  aex: number;
  dax: number;
}

export interface Snapshot extends IndexData {
  id: string;
  date: string;
  portfolioValue: number;
  capitalChange: number; // Amount added (+) or removed (-) at this snapshot date
}

export interface PerformanceMetric {
  date: string;
  timestamp: number;
  portfolio: number;
  dowJones: number;
  sp500: number;
  nasdaq: number;
  aex: number;
  dax: number;
  netInvested: number;
}

export enum IndexColor {
  Portfolio = '#10b981', // Emerald
  DowJones = '#f59e0b', // Amber
  SP500 = '#3b82f6',    // Blue
  Nasdaq = '#a855f7',   // Purple
  AEX = '#ef4444',      // Red
  DAX = '#06b6d4'       // Cyan
}
