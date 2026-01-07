import React from 'react';

interface Tank {
  id: string;
  name: string;
  level: number; // 0-100 percentage
  variant: 'primary' | 'danger';
}

interface StatusIndicator {
  label: string;
  status: 'normal' | 'warning' | 'danger';
}

interface ProcessVisualizationProps {
  tanks?: Tank[];
  statusIndicators?: StatusIndicator[];
}

const defaultTanks: Tank[] = [
  { id: 'tank-a', name: 'TANK A', level: 66, variant: 'primary' },
  { id: 'tank-b', name: 'TANK B', level: 50, variant: 'primary' },
  { id: 'purification', name: 'PURIFICATION', level: 75, variant: 'danger' },
];

const defaultStatusIndicators: StatusIndicator[] = [
  { label: 'Pump 1: ON', status: 'normal' },
  { label: 'Valve 2: CLOSED', status: 'danger' },
  { label: 'Flow: 12.5m³/h', status: 'normal' },
];

const ProcessVisualization: React.FC<ProcessVisualizationProps> = ({
  tanks = defaultTanks,
  statusIndicators = defaultStatusIndicators,
}) => {
  const getTankStyles = (variant: 'primary' | 'danger') => {
    if (variant === 'danger') {
      return {
        container: 'bg-rose-100 border-rose-300',
        fill: 'bg-rose-400/30',
        label: 'text-rose-700',
      };
    }
    return {
      container: 'bg-emerald-100 border-emerald-300',
      fill: 'bg-emerald-400/30',
      label: 'text-emerald-700',
    };
  };

  const getIndicatorStyles = (status: 'normal' | 'warning' | 'danger') => {
    switch (status) {
      case 'danger':
        return 'bg-rose-50 text-rose-500 border-rose-100';
      case 'warning':
        return 'bg-amber-50 text-amber-500 border-amber-100';
      default:
        return 'bg-white text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="relative w-full max-w-5xl aspect-video bg-white/50 rounded-[40px] border border-white/80 shadow-inner flex flex-col items-center justify-center p-10">
        {/* Visual assets placeholder - mimicking the 3D model */}
        <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-3xl flex items-center justify-center overflow-hidden bg-slate-50/50">
          <div className="text-center">
            {/* Tanks */}
            <div className="flex gap-10 mb-8 justify-center">
              {tanks.map((tank, idx) => {
                const styles = getTankStyles(tank.variant);
                return (
                  <div
                    key={tank.id}
                    className={`w-32 h-48 ${styles.container} rounded-2xl border-2 flex flex-col justify-end p-2 relative ${idx === 0 ? 'animate-pulse' : ''}`}
                  >
                    <div 
                      className={`${styles.fill} rounded-lg`} 
                      style={{ height: `${tank.level}%` }}
                    ></div>
                    <span className={`text-[10px] absolute top-2 left-2 font-bold ${styles.label}`}>
                      {tank.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="text-slate-400 font-medium">3D Process Visualization Active</p>

            {/* Status Indicators */}
            <div className="mt-4 flex gap-2 justify-center">
              {statusIndicators.map((indicator, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-1 rounded-full text-[10px] border ${getIndicatorStyles(indicator.status)}`}
                >
                  {indicator.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Floor elements decoration */}
        <div className="absolute bottom-6 right-6 w-32 h-32 opacity-20 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="2" />
            <path d="M50 10V90M10 50H90" stroke="#10b981" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ProcessVisualization;
