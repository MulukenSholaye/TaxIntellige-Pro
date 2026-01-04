
import React from 'react';
import { Database, RefreshCcw, CheckCircle2, Clock, Zap, ShieldCheck, Activity } from 'lucide-react';
import { DWH_SERVICES, DWH_LATENCY_TREND, DWH_STORAGE_SEGMENTS } from '../constants';
import ModulePortal from './ModulePortal';

const DWHMonitor: React.FC = () => {
  const dwhFilters = [
    { 
      id: 'node', 
      label: 'Search Node...', 
      type: 'autosuggest' as const,
      suggestions: [
        { id: '1', label: 'EU-WEST-1' },
        { id: '2', label: 'US-EAST-2' },
        { id: '3', label: 'ASIA-SOUTH-1' },
        { id: '4', label: 'LOC-DC-01' }
      ]
    },
    { id: 'status', label: 'Service Health', type: 'select' as const, options: ['Operational', 'Degraded', 'Offline'] },
    { id: 'layer', label: 'Data Layer', type: 'select' as const, options: ['ETL', 'Warehouse', 'Lake', 'API'] }
  ];

  const metrics = [
    { title: "Avg Latency", value: "42ms", change: "-5.1%", icon: Zap, colorClass: "text-primary" },
    { title: "System Uptime", value: "99.99%", change: "+0.01%", icon: ShieldCheck, colorClass: "text-success" },
    { title: "Data Ingested", value: "1.2TB", change: "+12.4%", icon: Activity, colorClass: "text-info" },
    { title: "Degraded Nodes", value: "1", change: "+100%", icon: Database, colorClass: "text-warning" }
  ];

  const tableData = DWH_SERVICES.map((s, i) => ({
    id: `NODE-${100 + i}`,
    name: s.service,
    type: s.latency,
    date: s.lastSync,
    status: s.status === 'operational' ? 'Completed' : 'Ongoing'
  }));

  return (
    <ModulePortal 
      title="Data Warehouse & Infrastructure"
      subtitle="Monitoring ETL pipelines, service health, and analytical engine performance."
      metrics={metrics}
      chartData={DWH_LATENCY_TREND}
      chartKey="latency"
      donutData={DWH_STORAGE_SEGMENTS}
      tableData={tableData}
      filters={dwhFilters}
      icon={Database}
    />
  );
};

export default DWHMonitor;
