
import React from 'react';
import { RevenueData, TaxpayerSegment, DWHStatus, Insight } from './types';

export const REVENUE_DATA: RevenueData[] = [
  { month: 'Jan', actual: 42000000, target: 40000000, lastYear: 38000000 },
  { month: 'Feb', actual: 38000000, target: 39000000, lastYear: 37500000 },
  { month: 'Mar', actual: 55000000, target: 50000000, lastYear: 48000000 },
  { month: 'Apr', actual: 48000000, target: 45000000, lastYear: 44000000 },
  { month: 'May', actual: 51000000, target: 52000000, lastYear: 49000000 },
  { month: 'Jun', actual: 62000000, target: 58000000, lastYear: 55000000 },
];

export const TAXPAYER_SEGMENTS: TaxpayerSegment[] = [
  { name: 'Large Corporate', value: 45, color: '#1e40af' },
  { name: 'SMEs', value: 30, color: '#3b82f6' },
  { name: 'Individuals', value: 15, color: '#60a5fa' },
  { name: 'Non-Profits', value: 10, color: '#93c5fd' },
];

export const DWH_SERVICES: DWHStatus[] = [
  { service: 'ETL Pipeline', status: 'operational', latency: '240ms', lastSync: '2 mins ago' },
  { service: 'Analytical Engine', status: 'operational', latency: '45ms', lastSync: 'Real-time' },
  { service: 'Data Lake (S3)', status: 'operational', latency: '12ms', lastSync: 'Real-time' },
  { service: 'Reporting API', status: 'degraded', latency: '1.2s', lastSync: '5 mins ago' },
];

export const DWH_LATENCY_TREND = [
  { time: '00:00', latency: 45 }, { time: '04:00', latency: 52 }, { time: '08:00', latency: 120 },
  { time: '12:00', latency: 85 }, { time: '16:00', latency: 60 }, { time: '20:00', latency: 40 },
];

export const DWH_STORAGE_SEGMENTS = [
  { name: 'Structured', value: 70, color: '#0d6efd' },
  { name: 'Unstructured', value: 20, color: '#6c757d' },
  { name: 'Cached', value: 10, color: '#198754' }
];

export const INITIAL_INSIGHTS: Insight[] = [
  {
    id: '1',
    title: 'VAT Gap Alert',
    description: 'Projected 5.2% gap in expected VAT collections for Q2 in the Retail sector.',
    impact: 'high',
    type: 'revenue',
  },
  {
    id: '2',
    title: 'High-Wealth Compliance',
    description: 'New data patterns suggest increased cross-border asset movement in Tier-1 HNIs.',
    impact: 'medium',
    type: 'compliance',
  },
];

// Module Specific Data
export const FILING_DATA = {
  trends: [
    { date: 'Mon', count: 1200 }, { date: 'Tue', count: 1900 }, { date: 'Wed', count: 1700 },
    { date: 'Thu', count: 2100 }, { date: 'Fri', count: 2400 }, { date: 'Sat', count: 800 }, { date: 'Sun', count: 400 }
  ],
  segments: [
    { name: 'E-filed', value: 85, color: '#0d6efd' },
    { name: 'Manual', value: 10, color: '#6c757d' },
    { name: 'Agent Upload', value: 5, color: '#198754' }
  ],
  recent: [
    { id: 'F-9921', name: 'Z-Tech Corp', type: 'VAT-20', status: 'Accepted', date: '2024-05-14' },
    { id: 'F-9922', name: 'Brenda Smith', type: 'PIT-1', status: 'Pending', date: '2024-05-14' },
    { id: 'F-9923', name: 'Loomis Logistics', type: 'CIT-Base', status: 'Accepted', date: '2024-05-13' }
  ]
};

export const AUDIT_DATA = {
  trends: [
    { month: 'Jan', cases: 40 }, { month: 'Feb', cases: 45 }, { month: 'Mar', cases: 60 },
    { month: 'Apr', cases: 55 }, { month: 'May', cases: 70 }, { month: 'Jun', cases: 85 }
  ],
  outcomes: [
    { name: 'Full Compliance', value: 40, color: '#198754' },
    { name: 'Minor Adjust', value: 35, color: '#ffc107' },
    { name: 'Significant Evasion', value: 25, color: '#dc3545' }
  ],
  recent: [
    { id: 'A-441', name: 'Nexus Trading', type: 'Field', status: 'Ongoing', date: '2024-05-01' },
    { id: 'A-442', name: 'Skyline Inc', type: 'Desk', status: 'Completed', date: '2024-04-28' },
    { id: 'A-443', name: 'Pioneer Retail', type: 'Risk-Based', status: 'Yield Found', date: '2024-04-25' }
  ]
};

export const COMPLIANCE_DATA = {
  aging: [
    { range: '0-30d', value: 12.5 }, { range: '31-60d', value: 8.2 }, { range: '61-90d', value: 5.1 }, { range: '90d+', value: 14.8 }
  ],
  debtTypes: [
    { name: 'Principal', value: 60, color: '#0d6efd' },
    { name: 'Penalty', value: 25, color: '#dc3545' },
    { name: 'Interest', value: 15, color: '#ffc107' }
  ]
};

export const REVENUE_STATS = {
  sources: [
    { name: 'Direct Taxes', value: 55, color: '#0d6efd' },
    { name: 'Indirect Taxes', value: 35, color: '#6610f2' },
    { name: 'Customs', value: 10, color: '#20c997' }
  ]
};

// New Registration Data
export const REG_TREND_DATA = [
  { date: '2023-10', count: 1200 },
  { date: '2023-11', count: 1450 },
  { date: '2023-12', count: 1300 },
  { date: '2024-01', count: 2100 },
  { date: '2024-02', count: 1800 },
  { date: '2024-03', count: 2400 },
];

export const REG_HISTOGRAM_DATA = [
  { range: '0-2h', frequency: 450 },
  { range: '2-6h', frequency: 1200 },
  { range: '6-12h', frequency: 800 },
  { range: '12-24h', frequency: 300 },
  { range: '24h+', frequency: 150 },
];

export const RECENT_REGISTRATIONS = [
  { id: 'REG-1029', name: 'Alpha Solutions Ltd', type: 'Corporate', status: 'Approved', date: '2024-05-12' },
  { id: 'REG-1030', name: 'John Doe', type: 'Individual', status: 'Pending', date: '2024-05-12' },
  { id: 'REG-1031', name: 'Global Tech Inc', type: 'Corporate', status: 'Approved', date: '2024-05-11' },
  { id: 'REG-1032', name: 'Maria Garcia', type: 'Individual', status: 'Verified', date: '2024-05-11' },
  { id: 'REG-1033', name: 'Green Valley NGO', type: 'Non-Profit', status: 'Rejected', date: '2024-05-10' },
  { id: 'REG-1034', name: 'Summit Retail', type: 'SME', status: 'Approved', date: '2024-05-10' },
];
