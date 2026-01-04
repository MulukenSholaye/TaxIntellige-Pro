
export interface RevenueData {
  month: string;
  actual: number;
  target: number;
  lastYear: number;
}

export interface TaxpayerSegment {
  name: string;
  value: number;
  color: string;
}

export interface DWHStatus {
  service: string;
  status: 'operational' | 'degraded' | 'offline';
  latency: string;
  lastSync: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  type: 'revenue' | 'compliance' | 'efficiency';
}
