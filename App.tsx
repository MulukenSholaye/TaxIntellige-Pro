
import React, { useState } from 'react';
import Layout from './components/Layout';
import DashboardOverview from './components/DashboardOverview';
import DWHMonitor from './components/DWHMonitor';
import GeminiInsightPanel from './components/GeminiInsightPanel';
import RegistrationPortal from './components/RegistrationPortal';
import ModulePortal from './components/ModulePortal';
import { 
  INITIAL_INSIGHTS, FILING_DATA, AUDIT_DATA, 
  COMPLIANCE_DATA, REVENUE_STATS, REVENUE_DATA, TAXPAYER_SEGMENTS,
  // Fix: Added missing registration data imports
  REG_TREND_DATA, RECENT_REGISTRATIONS
} from './constants';
import { 
  FileText, Scale, HandCoins, AlertTriangle, Briefcase, 
  TrendingUp, Users, ShieldAlert, Zap, Search, Target
} from 'lucide-react';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('dashboard');

  const renderContent = () => {
    if (currentPath.startsWith('dashboard')) return <DashboardOverview />;
    if (currentPath.startsWith('dwh')) return <DWHMonitor />;
    if (currentPath.startsWith('reg-') || currentPath === 'registration') {
        return <RegistrationPortal subPath={currentPath} />;
    }
    
    switch (currentPath) {
      case 'filing':
      case 'filing-submission':
      case 'filing-status':
      case 'filing-payments':
      case 'filing-refunds':
        return (
          <ModulePortal 
            title="Filing & Returns"
            subtitle="Real-time monitoring of return submissions and e-filing velocity."
            metrics={[
              { title: "Daily Submissions", value: "12.5k", change: "+5.1%", icon: FileText, colorClass: "text-primary" },
              { title: "E-Filing Rate", value: "92.4%", change: "+2.2%", icon: Zap, colorClass: "text-success" },
              { title: "Late Filers", value: "1,840", change: "+14%", icon: AlertTriangle, colorClass: "text-danger" },
              { title: "Processed Today", value: "10.1k", change: "+8.5%", icon: FileText, colorClass: "text-info" }
            ]}
            chartData={FILING_DATA.trends}
            chartKey="count"
            donutData={FILING_DATA.segments}
            tableData={FILING_DATA.recent}
            filters={[
              { id: 'district', label: 'Search District...', type: 'autosuggest', suggestions: [{id: '1', label: 'Central'}, {id: '2', label: 'Peripheral'}] },
              { id: 'form', label: 'Form Type', type: 'select', options: ['Form 101', 'VAT-20', 'CIT-1'] }
            ]}
            icon={FileText}
          />
        );
      case 'audit':
      case 'audit-selection':
      case 'audit-desk':
      case 'audit-field':
      case 'audit-quality':
        return (
          <ModulePortal 
            title="Audit & Inspection"
            subtitle="Risk-based audit orchestration and case lifecycle management."
            metrics={[
              { title: "Active Cases", value: "1,240", change: "+0.8%", icon: Scale, colorClass: "text-primary" },
              { title: "Audit Yield", value: "$4.2M", change: "+18%", icon: TrendingUp, colorClass: "text-success" },
              { title: "Field Audits", value: "320", change: "-2.4%", icon: Users, colorClass: "text-warning" },
              { title: "Risk Hits", value: "85%", change: "+5%", icon: Target, colorClass: "text-danger" }
            ]}
            chartData={AUDIT_DATA.trends}
            chartKey="cases"
            donutData={AUDIT_DATA.outcomes}
            tableData={AUDIT_DATA.recent}
            filters={[
              { id: 'sector', label: 'Sector...', type: 'autosuggest', suggestions: [{id: '1', label: 'Retail'}, {id: '2', label: 'Extractives'}] },
              { id: 'risk', label: 'Risk Level', type: 'select', options: ['High', 'Medium', 'Low'] }
            ]}
            icon={Scale}
          />
        );
      case 'compliance':
      case 'comp-enforcement':
      case 'comp-debt':
      case 'comp-plans':
      case 'comp-clearance':
        return (
          <ModulePortal 
            title="Compliance & Debt Recovery"
            subtitle="Strategic management of tax arrears and collection protocols."
            metrics={[
              { title: "Total Arrears", value: "$82.1M", change: "-4.5%", icon: HandCoins, colorClass: "text-danger" },
              { title: "Recovery Rate", value: "62.4%", change: "+1.2%", icon: TrendingUp, colorClass: "text-success" },
              { title: "Demand Notices", value: "4,210", change: "+12%", icon: FileText, colorClass: "text-warning" },
              { title: "Installment Plans", value: "842", change: "+3.4%", icon: HandCoins, colorClass: "text-primary" }
            ]}
            chartData={AUDIT_DATA.trends} // Reuse trend structure for demo
            chartKey="cases"
            donutData={COMPLIANCE_DATA.debtTypes}
            tableData={AUDIT_DATA.recent} // Reuse table structure for demo
            filters={[
              { id: 'debt_range', label: 'Debt Bracket', type: 'select', options: ['< $10k', '$10k - $100k', '> $100k'] },
              { id: 'stage', label: 'Recovery Stage', type: 'select', options: ['Demand', 'Legal', 'Payment Plan'] }
            ]}
            icon={HandCoins}
          />
        );
      case 'revenue':
      case 'rev-ledger':
      case 'rev-forecast':
      case 'rev-reconciliation':
        return (
          <ModulePortal 
            title="Revenue Accounting"
            subtitle="General ledger integrity and fiscal reporting synchronization."
            metrics={[
              { title: "MTD Collected", value: "$42.1M", change: "+14.2%", icon: TrendingUp, colorClass: "text-success" },
              { title: "Variance", value: "-0.2%", change: "-1.1%", icon: AlertTriangle, colorClass: "text-warning" },
              { title: "Ledger Items", value: "24.5k", change: "+0.5%", icon: Briefcase, colorClass: "text-primary" },
              { title: "Reconciled", value: "99.8%", change: "+0.1%", icon: Target, colorClass: "text-info" }
            ]}
            chartData={REVENUE_DATA}
            chartKey="actual"
            donutData={REVENUE_STATS.sources}
            tableData={FILING_DATA.recent}
            filters={[
              { id: 'period', label: 'Accounting Period', type: 'select', options: ['May 2024', 'Apr 2024'] },
              { id: 'branch', label: 'Branch Unit', type: 'autosuggest', suggestions: [{id: '1', label: 'HQ'}, {id: '2', label: 'North'}] }
            ]}
            icon={Briefcase}
          />
        );
      case 'risk':
      case 'risk-scoring':
      case 'risk-profiling':
      case 'risk-taxgap':
        return (
          <ModulePortal 
            title="Risk Management"
            subtitle="Machine-learning driven taxpayer scoring and tax gap analysis."
            metrics={[
              { title: "Risk Alerts", value: "142", change: "+4.1%", icon: ShieldAlert, colorClass: "text-danger" },
              { title: "Scored Entities", value: "2.1M", change: "+1.2%", icon: Users, colorClass: "text-primary" },
              { title: "Avg Score", value: "68/100", change: "-2.1%", icon: Target, colorClass: "text-warning" },
              { title: "Verified Clean", value: "85%", change: "+0.5%", icon: Users, colorClass: "text-success" }
            ]}
            chartData={REG_TREND_DATA}
            chartKey="count"
            donutData={TAXPAYER_SEGMENTS}
            tableData={RECENT_REGISTRATIONS}
            filters={[
              { id: 'model', label: 'Model Version', type: 'select', options: ['V2.1-Alpha', 'V1.9-Stable'] },
              { id: 'threshold', label: 'Threshold', type: 'select', options: ['> 80%', '> 50%', '> 30%'] }
            ]}
            icon={ShieldAlert}
          />
        );
      case 'fraud':
      case 'fraud-redflags':
      case 'fraud-network':
      case 'fraud-intel':
      case 'fraud-whistle':
        return (
          <ModulePortal 
            title="Fraud & Intelligence"
            subtitle="Evasion network mapping and advanced intelligence monitoring."
            metrics={[
              { title: "Red Flags", value: "84", change: "+24%", icon: AlertTriangle, colorClass: "text-danger" },
              { title: "Network Nodes", value: "1,240", change: "+5.1%", icon: Search, colorClass: "text-primary" },
              { title: "Closed Intel", value: "12", change: "+20%", icon: Target, colorClass: "text-success" },
              { title: "Est. Recovery", value: "$1.2M", change: "+15%", icon: TrendingUp, colorClass: "text-info" }
            ]}
            chartData={AUDIT_DATA.trends}
            chartKey="cases"
            donutData={AUDIT_DATA.outcomes}
            tableData={AUDIT_DATA.recent}
            filters={[
              { id: 'intel_source', label: 'Source System', type: 'select', options: ['Whistleblower', 'Bank Sync', 'Cross-Border'] },
              { id: 'priority', label: 'Priority', type: 'select', options: ['P0 - Critical', 'P1 - High'] }
            ]}
            icon={AlertTriangle}
          />
        );
      default:
        return (
          <div className="container py-5">
            <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
              <h4 className="fw-bold">Module Overview</h4>
              <p className="text-muted">Navigate to a specific sub-item in the sidebar to view detailed analytics.</p>
              <button onClick={() => setCurrentPath('dashboard')} className="btn btn-primary px-4 mt-3">Back to Dashboard</button>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout activePath={currentPath} onNavigate={setCurrentPath}>
      {renderContent()}
      <GeminiInsightPanel />
    </Layout>
  );
};

export default App;
