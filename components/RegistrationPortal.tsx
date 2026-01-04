
import React from 'react';
import { 
  Users, UserCheck, Clock, ShieldAlert, Briefcase, Fingerprint, FileBadge 
} from 'lucide-react';
import { 
  REG_TREND_DATA, RECENT_REGISTRATIONS, TAXPAYER_SEGMENTS 
} from '../constants';
import ModulePortal from './ModulePortal';

interface Props {
  subPath: string;
}

const RegistrationPortal: React.FC<Props> = ({ subPath }) => {
  const getTitle = () => {
    return subPath.replace('reg-', '').replace('-', ' ').toUpperCase();
  };

  const isCorporate = subPath.includes('corporate');
  const isBiometric = subPath.includes('biometric');

  const regFilters = [
    { 
      id: 'entity_type', 
      label: 'Entity Type', 
      type: 'autosuggest' as const,
      suggestions: [
        { id: '1', label: 'Public Limited' },
        { id: '2', label: 'Private Limited' },
        { id: '3', label: 'Partnership' },
        { id: '4', label: 'Sole Proprietor' },
        { id: '5', label: 'Non-Governmental' }
      ]
    },
    { id: 'status', label: 'Registry Status', type: 'select' as const, options: ['Approved', 'Pending', 'Verified', 'Rejected'] },
    { id: 'enrol_date', label: 'Submission', type: 'date' as const }
  ];

  const metrics = [
    { 
      title: isCorporate ? "Corporate Entities" : "Total Registry", 
      value: isCorporate ? "142k" : "2.4M", 
      change: "+4.2%", 
      icon: isCorporate ? Briefcase : Users, 
      colorClass: "text-primary" 
    },
    { 
      title: isBiometric ? "Sync Success" : "Verification Rate", 
      value: "98.2%", 
      change: "+0.5%", 
      icon: isBiometric ? Fingerprint : UserCheck, 
      colorClass: "text-success" 
    },
    { 
      title: "Pending TINs", 
      value: "4,210", 
      change: "-12%", 
      icon: Clock, 
      colorClass: "text-warning" 
    },
    { 
      title: "Risk Flags", 
      value: "128", 
      change: "+14%", 
      icon: ShieldAlert, 
      colorClass: "text-danger" 
    }
  ];

  return (
    <ModulePortal 
      title={`${getTitle()} Registry`}
      subtitle={`Comprehensive lifecycle tracking for ${isCorporate ? 'legal entities' : 'taxpayers'}.`}
      metrics={metrics}
      chartData={REG_TREND_DATA}
      chartKey="count"
      donutData={TAXPAYER_SEGMENTS}
      tableData={RECENT_REGISTRATIONS}
      filters={regFilters}
      icon={isCorporate ? Briefcase : Users}
    />
  );
};

export default RegistrationPortal;
