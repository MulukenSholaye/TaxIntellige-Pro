
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, UserPlus, FileText, ShieldCheck, AlertOctagon, 
  Search, ChevronRight, ChevronDown, Menu, X, User, Sparkles, 
  Circle, Database, Settings, Bell, Scale, HandCoins, Briefcase 
} from 'lucide-react';

const NAV_ITEMS = [
  { 
    id: 'dashboard', label: 'Executive Overview', icon: LayoutDashboard,
    subItems: [
      { id: 'dashboard-kpi', label: 'Performance KPIs' },
      { id: 'dashboard-regional', label: 'Regional Analytics' }
    ]
  },
  { 
    id: 'registration', label: 'Registration', icon: UserPlus,
    subItems: [
      { id: 'reg-individual', label: 'Individual Enrolment' },
      { id: 'reg-corporate', label: 'Corporate Registry' },
      { id: 'reg-verification', label: 'Identity Verification' },
      { id: 'reg-tin', label: 'TIN Issuance' },
      { id: 'reg-directory', label: 'Global Directory' },
      { id: 'reg-certificates', label: 'Tax Certificates' },
      { id: 'reg-agents', label: 'Agent Licensing' },
      { id: 'reg-deregistration', label: 'Deregistration' },
      { id: 'reg-biometrics', label: 'Biometric Sync' },
      { id: 'reg-analytics', label: 'Registry Analytics' }
    ]
  },
  { 
    id: 'filing', label: 'Filing & Returns', icon: FileText,
    subItems: [
      { id: 'filing-submission', label: 'Return Logs' },
      { id: 'filing-payments', label: 'Payment Sync' }
    ]
  },
  { 
    id: 'audit', label: 'Audit', icon: Scale,
    subItems: [
      { id: 'audit-selection', label: 'Case Selection' },
      { id: 'audit-field', label: 'Field Audits' }
    ]
  },
  { 
    id: 'compliance', label: 'Compliance & Debt', icon: HandCoins,
    subItems: [
      { id: 'comp-debt', label: 'Arrears' },
      { id: 'comp-enforcement', label: 'Enforcement' }
    ]
  },
  { 
    id: 'risk', label: 'Risk Management', icon: ShieldCheck,
    subItems: [
      { id: 'risk-scoring', label: 'Risk Scoring' },
      { id: 'risk-taxgap', label: 'Tax Gap' }
    ]
  },
  { 
    id: 'fraud', label: 'Fraud & Intel', icon: AlertOctagon,
    subItems: [
      { id: 'fraud-redflags', label: 'Red Flags' },
      { id: 'fraud-network', label: 'Network Graph' }
    ]
  },
  { 
    id: 'revenue', label: 'Revenue Accounting', icon: Briefcase,
    subItems: [
      { id: 'rev-ledger', label: 'General Ledger' },
      { id: 'rev-forecast', label: 'Forecasting' }
    ]
  },
  { 
    id: 'dwh', label: 'Data Warehouse', icon: Database,
    subItems: [
      { id: 'dwh-etl', label: 'ETL Status' },
      { id: 'dwh-health', label: 'System Health' }
    ]
  }
];

// Distinct shades of blue for visual hierarchy
const SIDEBAR_BG = '#0b132b'; // Deep navy
const NAVBAR_BG = '#162447';  // Slightly lighter charcoal navy

const SidebarItem = ({ item, activePath, onNavigate, isExpanded, onToggle }: any) => {
  const isParentActive = item.subItems.some((sub: any) => sub.id === activePath);
  const isActive = activePath === item.id || isParentActive;

  return (
    <div className="mb-1 px-2">
      <button
        onClick={() => onToggle(item.id)}
        className={`btn w-100 text-start d-flex align-items-center justify-content-between py-2 border-0 transition-all ${
          isActive ? 'bg-primary text-white shadow-sm' : 'text-light-50 hover-bg-blue-dark'
        }`}
        style={{ borderRadius: '8px' }}
      >
        <div className="d-flex align-items-center overflow-hidden">
          <item.icon size={18} className="me-2 flex-shrink-0" />
          <span className="fw-medium text-truncate" style={{ fontSize: '0.875rem' }}>{item.label}</span>
        </div>
        {item.subItems.length > 0 && (
          isExpanded ? <ChevronDown size={14} className="flex-shrink-0" /> : <ChevronRight size={14} className="flex-shrink-0" />
        )}
      </button>

      {isExpanded && item.subItems.length > 0 && (
        <div className="ms-4 ps-2 border-start border-light border-opacity-10 mt-1">
          {item.subItems.map((sub: any) => (
            <button
              key={sub.id}
              onClick={() => onNavigate(sub.id)}
              className={`btn btn-sm w-100 text-start border-0 py-1 transition-colors ${
                activePath === sub.id ? 'text-white fw-bold' : 'text-white-50 hover-text-white'
              }`}
              style={{ fontSize: '0.8rem' }}
            >
              <Circle size={4} className={`me-2 ${activePath === sub.id ? 'fill-white' : ''}`} />
              {sub.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Layout: React.FC<{ children: React.ReactNode; activePath: string; onNavigate: (path: string) => void }> = ({ children, activePath, onNavigate }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboard']);
  const [isMobileOpen, setMobileOpen] = useState(false);

  const toggleItem = (id: string) => {
    setExpandedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="d-flex flex-row h-100 overflow-hidden bg-light">
      {/* Sidebar - Deep Navy */}
      <aside 
        className="d-none d-md-flex flex-column flex-shrink-0 shadow-lg"
        style={{ width: '260px', backgroundColor: SIDEBAR_BG, transition: 'width 0.3s', borderRight: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="p-4 mb-2 d-flex align-items-center gap-2">
          <div className="bg-primary p-2 rounded-3 shadow-sm">
            <Sparkles className="text-white" size={20} />
          </div>
          <div>
            <h6 className="text-white mb-0 fw-bold">TaxIntelli</h6>
            <span className="text-primary fw-bold text-uppercase" style={{ fontSize: '0.6rem', letterSpacing: '1px' }}>Analytics Suite</span>
          </div>
        </div>

        <div className="flex-grow-1 overflow-auto custom-scrollbar pb-4">
          <small className="text-white-50 text-uppercase fw-bold px-4 mb-2 d-block" style={{ fontSize: '0.65rem' }}>Management</small>
          {NAV_ITEMS.map(item => (
            <SidebarItem 
              key={item.id} item={item} activePath={activePath} onNavigate={onNavigate} 
              isExpanded={expandedItems.includes(item.id)} onToggle={toggleItem}
            />
          ))}
        </div>

        <div className="p-3 border-top border-light border-opacity-10 bg-dark bg-opacity-25">
          <button className="btn btn-link text-decoration-none text-white-50 w-100 text-start d-flex align-items-center gap-2 p-2">
            <Settings size={16} />
            <span className="small">Preferences</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="d-flex flex-column flex-grow-1 min-vw-0">
        <header 
          className="navbar navbar-expand px-4 shadow-sm" 
          style={{ height: '64px', backgroundColor: NAVBAR_BG, borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <button className="btn d-md-none border-0 p-0 text-white" onClick={() => setMobileOpen(true)}><Menu /></button>
          
          <div className="input-group input-group-sm w-25 ms-3 d-none d-lg-flex">
            <span className="input-group-text border-0" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
              <Search size={16} className="text-white-50" />
            </span>
            <input 
              type="text" 
              className="form-control border-0 text-white" 
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff' }} 
              placeholder="Global search..." 
            />
          </div>

          <div className="ms-auto d-flex align-items-center gap-3">
            <button className="btn btn-link text-white-50 position-relative p-1">
              <Bell size={20} />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-dark" style={{ fontSize: '0.4rem', padding: '0.2rem' }}> </span>
            </button>
            <div className="vr bg-light opacity-10 mx-2 h-50 align-self-center"></div>
            <div className="d-flex align-items-center gap-2">
              <div className="text-end d-none d-sm-block text-white">
                <div className="fw-bold small lh-1">Tax Office</div>
                <small className="text-white-50" style={{ fontSize: '0.65rem' }}>Administrator</small>
              </div>
              <div className="bg-light bg-opacity-10 p-2 rounded-circle border border-light border-opacity-10">
                <User size={20} className="text-white-50" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow-1 overflow-auto p-4 p-lg-5">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="position-fixed inset-0 z-3 d-md-none" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setMobileOpen(false)}>
          <div className="h-100 d-flex flex-column" style={{ width: '280px', backgroundColor: SIDEBAR_BG }} onClick={e => e.stopPropagation()}>
            <div className="p-4 d-flex justify-content-between align-items-center border-bottom border-light border-opacity-10">
              <span className="text-white fw-bold">TaxIntelli</span>
              <button className="btn btn-link text-white p-0" onClick={() => setMobileOpen(false)}><X size={24} /></button>
            </div>
            <nav className="p-3 overflow-auto custom-scrollbar flex-grow-1">
              {NAV_ITEMS.map(item => (
                <SidebarItem key={item.id} item={item} activePath={activePath} onNavigate={onNavigate} isExpanded={expandedItems.includes(item.id)} onToggle={toggleItem} />
              ))}
            </nav>
          </div>
        </div>
      )}

      <style>{`
        .hover-bg-blue-dark:hover { background-color: rgba(255,255,255,0.05); color: #fff; }
        .text-light-50 { color: rgba(255,255,255,0.7); }
        .text-white-50 { color: rgba(255,255,255,0.6); }
        .hover-text-white:hover { color: #fff !important; }
        ::placeholder { color: rgba(255,255,255,0.3) !important; }
      `}</style>
    </div>
  );
};

export default Layout;
