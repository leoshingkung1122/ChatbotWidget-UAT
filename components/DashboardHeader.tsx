import React, { useEffect, useState } from 'react';
import { getOrgNameFromToken } from '../utils/jwt';

// Organization display names mapping
const ORG_DISPLAY_NAMES: Record<string, string> = {
  'nkch': 'สถานี NKCH',
  'bangpla': 'สถานี Bang Pla',
  'banbueng': 'สถานี Ban Bueng',
  'raiking': 'สถานี Rai King',
  'phrae': 'สถานี Phrae',
};

interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
  systemStatus?: 'optimal' | 'warning' | 'critical';
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title = 'Operational Dashboard',
  subtitle = 'Real-time wastewater treatment monitoring',
  systemStatus = 'optimal'
}) => {
  const [orgName, setOrgName] = useState<string | null>(null);

  useEffect(() => {
    const org = getOrgNameFromToken();
    setOrgName(org);
  }, []);

  const statusConfig = {
    optimal: {
      color: 'bg-emerald-500',
      text: 'SYSTEM HEALTH: OPTIMAL',
    },
    warning: {
      color: 'bg-amber-500',
      text: 'SYSTEM HEALTH: WARNING',
    },
    critical: {
      color: 'bg-rose-500',
      text: 'SYSTEM HEALTH: CRITICAL',
    },
  };

  const status = statusConfig[systemStatus];
  const displayOrgName = orgName ? (ORG_DISPLAY_NAMES[orgName.toLowerCase()] || orgName) : null;

  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <div>
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800">{title}</h2>
          {displayOrgName && (
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs sm:text-sm font-semibold">
              📍 {displayOrgName}
            </span>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
      </div>
      <div className="flex gap-4">
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
          <span className={`w-2 h-2 ${status.color} rounded-full`}></span>
          <span className="text-xs font-semibold text-slate-600">{status.text}</span>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
