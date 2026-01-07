import React from 'react';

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

  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        <p className="text-slate-500 text-sm">{subtitle}</p>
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
