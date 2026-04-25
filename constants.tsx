
import { IndexColor } from './types';

export const INDEX_METADATA = [
  { key: 'portfolio', label: 'My Portfolio', color: IndexColor.Portfolio },
  { key: 'sp500', label: 'S&P 500', color: IndexColor.SP500 },
  { key: 'nasdaq', label: 'Nasdaq', color: IndexColor.Nasdaq },
  { key: 'dowJones', label: 'Dow Jones', color: IndexColor.DowJones },
  { key: 'aex', label: 'AEX', color: IndexColor.AEX },
  { key: 'dax', label: 'DAX', color: IndexColor.DAX },
];

export const MOCK_INITIAL_DATA = [
  { id: '1', date: '2023-12-28', portfolioValue: 100000, dowJones: 37710, sp500: 4783, nasdaq: 15095, aex: 780, dax: 16700 },
  { id: '2', date: '2024-01-05', portfolioValue: 102500, dowJones: 37466, sp500: 4697, nasdaq: 14524, aex: 775, dax: 16594 },
  { id: '3', date: '2024-01-12', portfolioValue: 101800, dowJones: 37592, sp500: 4783, nasdaq: 14972, aex: 778, dax: 16675 },
  { id: '4', date: '2024-01-19', portfolioValue: 104200, dowJones: 37863, sp500: 4839, nasdaq: 15310, aex: 785, dax: 16553 },
  { id: '5', date: '2024-01-26', portfolioValue: 106000, dowJones: 38109, sp500: 4890, nasdaq: 15455, aex: 810, dax: 16961 },
];
