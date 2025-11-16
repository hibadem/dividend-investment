export interface Stock {
  symbol: string;
  name: string;
  price: number;
  yield: number;
  trend: 'up' | 'down';
  change: number;
  sector?: string;
  lastDividend?: number;
  dividendDate?: string;
  kapUrl?: string;
}

export interface StockResponse {
  stocks: Stock[];
  lastUpdated: string;
}

export interface HistoricalData {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}