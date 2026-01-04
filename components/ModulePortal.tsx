
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';
import { 
  ArrowUpRight, Info, MoreHorizontal, Download, RefreshCcw
} from 'lucide-react';
import FilterBar from './FilterBar';

const MetricCard = ({ title, value, change, icon: Icon, colorClass }: any) => (
  <div className="col">
    <div className="card h-100 border-0 shadow-sm rounded-4 transition-transform hover-scale">
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className={`p-3 rounded-4 bg-opacity-10 ${colorClass.replace('text-', 'bg-')}`}>
            <Icon className={colorClass} size={24} />
          </div>
          <span className={`badge rounded-pill d-flex align-items-center gap-1 ${parseFloat(change) >= 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
            {change} <ArrowUpRight size={12} className={parseFloat(change) < 0 ? 'rotate-90' : ''} />
          </span>
        </div>
        <div className="text-muted small fw-bold text-uppercase mb-1">{title}</div>
        <h3 className="fw-bold mb-0">{value}</h3>
      </div>
    </div>
  </div>
);

interface ModulePortalProps {
  title: string;
  subtitle: string;
  metrics: any[];
  chartData: any[];
  chartKey: string;
  donutData: any[];
  tableData: any[];
  filters: any[];
  icon: any;
}

const ModulePortal: React.FC<ModulePortalProps> = ({ 
  title, subtitle, metrics, chartData, chartKey, donutData, tableData, filters, icon: HeaderIcon 
}) => {
  return (
    <div className="container-fluid p-0 pb-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-3">
          <div className="bg-primary-subtle p-3 rounded-4 text-primary d-none d-sm-block">
            <HeaderIcon size={32} />
          </div>
          <div>
            <h2 className="fw-bold text-dark mb-1">{title}</h2>
            <p className="text-muted mb-0">{subtitle}</p>
          </div>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center gap-2">
            <Download size={16} /> Export
          </button>
          <button className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2">
            <RefreshCcw size={16} /> Sync
          </button>
        </div>
      </div>

      <FilterBar fields={filters} onFilterChange={() => {}} />

      <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4 mb-5">
        {metrics.map((m, i) => <MetricCard key={i} {...m} />)}
      </div>

      <div className="row g-4 mb-5">
        {/* Primary Trend Chart */}
        <div className="col-12 col-xl-8">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 p-4 d-flex justify-content-between">
              <h5 className="fw-bold mb-0">System Throughput & Volume</h5>
              <button className="btn btn-link p-0 text-muted"><Info size={16} /></button>
            </div>
            <div className="card-body p-4 pt-0">
              <div style={{ height: '350px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#0d6efd" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey={Object.keys(chartData[0])[0]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey={chartKey} stroke="#0d6efd" strokeWidth={3} fillOpacity={1} fill="url(#primaryGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="col-12 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 p-4">
              <h5 className="fw-bold mb-0">Segmentation Analysis</h5>
            </div>
            <div className="card-body p-4 pt-0 text-center">
              <div style={{ height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={donutData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} dataKey="value" paddingAngle={5}>
                      {donutData.map((entry, index) => <Cell key={`c-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-start">
                {donutData.map((seg, i) => (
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

      {/* Data Table */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white p-4 border-bottom d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Record Ledger</h5>
          <button className="btn btn-sm btn-light border"><MoreHorizontal size={14} /></button>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 text-muted small py-3">ID</th>
                <th className="text-muted small py-3">ENTITY</th>
                <th className="text-muted small py-3">TYPE</th>
                <th className="text-muted small py-3">DATE</th>
                <th className="text-muted small py-3">STATUS</th>
                <th className="text-end pe-4 text-muted small py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, i) => (
                <tr key={i}>
                  <td className="ps-4 py-3 fw-bold text-dark">{row.id}</td>
                  <td className="py-3 fw-medium">{row.name}</td>
                  <td className="py-3"><span className="badge bg-light text-dark border">{row.type}</span></td>
                  <td className="py-3 text-muted small">{row.date}</td>
                  <td className="py-3">
                    <span className={`badge rounded-pill px-3 py-2 ${
                      row.status === 'Accepted' || row.status === 'Approved' || row.status === 'Completed' ? 'bg-success-subtle text-success' : 
                      row.status === 'Pending' || row.status === 'Ongoing' ? 'bg-warning-subtle text-warning' : 'bg-danger-subtle text-danger'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="text-end pe-4 py-3">
                    <button className="btn btn-sm btn-link text-primary p-0 fw-bold text-decoration-none">Inspect</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <style>{`
        .hover-scale:hover { transform: translateY(-4px); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
      `}</style>
    </div>
  );
};

export default ModulePortal;
