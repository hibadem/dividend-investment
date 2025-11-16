import axios from 'axios';
import { Stock, StockResponse, HistoricalData } from '../types/stock';

// Mock BIST data for development since TradingView Widget API will handle real-time data display
const mockBistStocks: Stock[] = [
  {
    symbol: 'tuprs',
    name: 'Akbank',
    price: 42.76,
    yield: 3.2,
    trend: 'up',
    change: 1.2,
    sector: 'Banking',
    lastDividend: 1.35,
    dividendDate: '2024-04-15',
    kapUrl: 'https://www.kap.org.tr/en/sirket/AKBNK'
  },
  {
    symbol: 'EREGL',
    name: 'Ereğli Demir ve Çelik',
    price: 38.54,
    yield: 4.8,
    trend: 'up',
    change: 0.8,
    sector: 'Steel',
    lastDividend: 1.85,
    dividendDate: '2024-05-20',
    kapUrl: 'https://www.kap.org.tr/en/sirket/EREGL'
  },
  {
    symbol: 'GARAN',
    name: 'Garanti BBVA',
    price: 44.92,
    yield: 3.5,
    trend: 'down',
    change: -0.4,
    sector: 'Banking',
    lastDividend: 1.55,
    dividendDate: '2024-04-10',
    kapUrl: 'https://www.kap.org.tr/en/sirket/GARAN'
  },
  {
    symbol: 'THYAO',
    name: 'Türk Hava Yolları',
    price: 248.60,
    yield: 2.1,
    trend: 'up',
    change: 1.5,
    sector: 'Transportation',
    lastDividend: 5.20,
    dividendDate: '2024-06-01',
    kapUrl: 'https://www.kap.org.tr/en/sirket/THYAO'
  }
];

// Use mock data for now, as we'll be using TradingView widgets for real-time data
export const fetchStocks = async (): Promise<StockResponse> => {
  return {
    stocks: mockBistStocks,
    lastUpdated: new Date().toISOString()
  };
};

export const fetchStockDetails = async (symbol: string): Promise<Stock | null> => {
  const stock = mockBistStocks.find(s => s.symbol === symbol);
  return stock || null;
};

export const fetchHistoricalData = async (symbol: string): Promise<HistoricalData[]> => {
  // This will be handled by TradingView widget
  return [];
};

export const fetchKapAnnouncements = async (symbol: string) => {
  try {
    const response = await axios.get(`https://www.kap.org.tr/en/api/stocks/${symbol}/announcements`);
    console.log(response)
    return response.data;
  } catch (error) {
    console.error('Error fetching KAP announcements:', error);
    return [];
  }
};