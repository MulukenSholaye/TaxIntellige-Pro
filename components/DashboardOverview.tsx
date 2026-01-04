
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie 
} from 'recharts';
import { TrendingUp, Users, AlertCircle, FileText, ArrowUpRight } from 'lucide-react';
import { REVENUE_DATA, TAXPAYER_SEGMENTS } from '../constants';
import FilterBar from './FilterBar';

const KPIWidget = ({ title, value, change, icon: Icon, colorClass }: any) => (
  <div className="col">
    <div className="card h-100 border-0 shadow-sm rounded-4">
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className={`p-3 rounded-4 bg-opacity-10 ${colorClass.replace('text-', 'bg-')}`} style={{ backgroundColor: 'rgba(13, 110, 253, 0.1)' }}>
            <Icon className={colorClass} size={24} />
          </div>
          <span className="badge rounded-pill bg-success-subtle text-success d-flex align-items-center gap-1">
            {change} <ArrowUpRight size={12} />
          </span>
        </div>
        <div className="text-muted small fw-bold text-uppercase mb-1">{title}</div>
        <h3 className="fw-bold mb-0">{value}</h3>
      </div>
    </div>
  </div>
);

const DashboardOverview: React.FC = () => {
  const dashboardFilters = [
    { id: 'fiscal_year', label: 'Fiscal Year', type: 'select' as const, options: ['2024', '2023', '2022'] },
    { 
      id: 'region', 
      label: 'Search Region...', 
      type: 'autosuggest' as const, 
      suggestions: [
        { id: '1', label: 'Northern District' },
        { id: '2', label: 'Southern Hub' },
        { id: '3', label: 'Eastern Sector' },
        { id: '4', label: 'Western Division' },
        { id: '5', label: 'Capital City' }
      ]
    },
    { id: 'tax_type', label: 'Tax Type', type: 'select' as const, options: ['Corporate Income', 'VAT', 'Personal Income', 'Excise'] },
    { id: 'start_date', label: 'Start', type: 'date' as const }
  ];

  return (
    <div className="container-fluid p-0">
      <div className="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Executive Dashboard</h2>
          <p className="text-muted mb-0">System-wide fiscal performance and taxpayer analytics.</p>
        </div>
      </div>

      <FilterBar fields={dashboardFilters} onFilterChange={(f) => console.log('Dashboard Filters:', f)} />

      <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4 mb-5">
        <KPIWidget title="Total Revenue" value="$482.1M" change="+14.2%" icon={TrendingUp} colorClass="text-primary" />
        <KPIWidget title="Registered Entities" value="2.4M" change="+2.8%" icon={Users} colorClass="text-success" />
        <KPIWidget title="Pending Audits" value="1,240" change="+0.4%" icon={FileText} colorClass="text-warning" />
        <KPIWidget title="Risk Alerts" value="42" change="-12.1%" icon={AlertCircle} colorClass="text-danger" />
      </div>

      <div className="row g-4">
        <div className="col-12 col-xl-8">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">Revenue Collection Trends</h5>
            </div>
            <div className="card-body p-4 pt-0">
              <div style={{ height: '350px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}>
                    <defs>
                      <linearGradient id="colorAct" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#0d6efd" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} tickFormatter={(v) => `$${v/1000000}M`} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="actual" stroke="#0d6efd" strokeWidth={3} fillOpacity={1} fill="url(#colorAct)" />
                    <Area type="monotone" dataKey="target" stroke="#adb5bd" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">Revenue by Segment</h5>
            </div>
            <div className="card-body p-4 pt-0">
              <div style={{ height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={TAXPAYER_SEGMENTS} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value" paddingAngle={5}>
                      {TAXPAYER_SEGMENTS.map((entry, index) => <Cell key={`c-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4">
                {TAXPAYER_SEGMENTS.map((seg, i) => (
                  <div key={i} className="d-flex align-items-center justify-content-between mb-2">
                    <div className="d-flex align-items-center">
                      <div className="rounded-circle me-2" style={{ width: '10px', height: '10px', backgroundColor: seg.color }}></div>
                      <small className="text-muted">{seg.name}</small>
                    </div>
                    <span className="fw-bold small">{seg.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
