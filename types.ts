
export enum MarketSentiment {
  BULLISH = 'Bullish',
  BEARISH = 'Bearish',
  NEUTRAL = 'Neutral'
}

export interface PriceData {
  time: string;
  price: number;
}

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  balance: number;
}

export interface UserProfile {
  name: string;
  email: string;
  accountBalance: number;
  totalProfit: number;
  totalBonus: number;
}

export interface AIInsight {
  topic: string;
  summary: string;
  action: string;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface Transaction {
  id: string;
  type: 'Deposit' | 'Withdrawal' | 'Trade';
  amount: string;
  asset: string;
  status: 'Pending' | 'Completed' | 'Rejected';
  date: string;
  proofUrl?: string;
}
