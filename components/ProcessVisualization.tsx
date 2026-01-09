import React, { useState, useEffect } from 'react';
import ChatModal from './ChatModal';
import { getOrgNameFromToken } from '../utils/jwt';
import { getDevicesForStation, DeviceItem } from '../constants/devices';

// Icons
const WifiIcon = ({ active }: { active?: boolean }) => (
  <svg className={`w-8 h-8 ${active ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
  </svg>
);

const WifiOffIcon = () => (
  <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a5 5 0 01-1.414-7.072m7.071 7.072L12 12.343M3 3l18 18" />
  </svg>
);

const PowerIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
  </svg>
);

const ToolIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const RefreshIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const ChatBubbleIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

interface EquipmentData {
  name: string;
  thai_name: string;
  location_name: string;
  status: 'online' | 'offline' | 'maintenance';
  controlMode: 'remote' | 'local';
  operationMode: 'auto' | 'manual';
  runtime: {
    minutes: number;
    hours: number;
  };
  signalStatus: 'normal' | 'warning' | 'error';
}

const ProcessVisualization: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [devices, setDevices] = useState<DeviceItem[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<DeviceItem | null>(null);
  const [equipmentData, setEquipmentData] = useState<EquipmentData>({
    name: '',
    thai_name: '',
    location_name: '',
    status: 'online',
    controlMode: 'remote',
    operationMode: 'auto',
    runtime: { minutes: 44, hours: 601 },
    signalStatus: 'normal',
  });

  useEffect(() => {
    const orgName = getOrgNameFromToken();
    if (orgName) {
      const stationDevices = getDevicesForStation(orgName);
      setDevices(stationDevices);
      if (stationDevices.length > 0) {
        setSelectedDevice(stationDevices[0]);
        updateEquipmentFromDevice(stationDevices[0]);
      }
    }
  }, []);

  const updateEquipmentFromDevice = (device: DeviceItem) => {
    setEquipmentData(prev => ({
      ...prev,
      name: device.name.toUpperCase(),
      thai_name: device.thai_name,
      location_name: device.location_name,
    }));
  };

  const handleDeviceChange = (deviceName: string) => {
    const device = devices.find(d => d.name === deviceName);
    if (device) {
      setSelectedDevice(device);
      updateEquipmentFromDevice(device);
    }
  };

  return (
    <>
      <div className="flex-1 flex items-center justify-center p-2 sm:p-4 overflow-x-hidden">
        <div className="w-full max-w-4xl bg-gradient-to-br from-white to-slate-50 rounded-2xl sm:rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-white px-3 sm:px-6 py-3 sm:py-4 border-b border-slate-100">
            {/* Title Row */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-xl sm:text-2xl">🏭</span>
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm sm:text-lg font-bold text-slate-800 truncate">
                  {equipmentData.thai_name} : {equipmentData.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 truncate">{equipmentData.location_name}</p>
              </div>
            </div>
            
            {/* Action Buttons - Grid layout for responsive */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {/* Device Dropdown */}
              <select
                value={selectedDevice?.name || ''}
                onChange={(e) => handleDeviceChange(e.target.value)}
                className="col-span-2 sm:col-span-1 appearance-none bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 sm:px-4 py-3 sm:py-2.5 rounded-xl sm:rounded-full text-sm font-bold transition-colors cursor-pointer border-2 border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-sm w-full sm:w-auto sm:min-w-[120px]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23059669' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.75rem center',
                  backgroundSize: '1.25rem'
                }}
              >
                {devices.map((device) => (
                  <option key={device.name} value={device.name}>
                    {device.name.toUpperCase()}
                  </option>
                ))}
              </select>

              {/* Chat Button */}
              <button
                type="button"
                onClick={() => setIsChatOpen(true)}
                className="flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-600 rounded-xl sm:rounded-full text-sm font-medium transition-colors border border-emerald-200 w-full sm:w-auto"
              >
                <ChatBubbleIcon className="w-5 h-5 flex-shrink-0" />
                <span>แชท AI</span>
              </button>
              
              {/* Power Button */}
              <button 
                type="button"
                className={`flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 rounded-xl sm:rounded-full text-sm font-medium transition-colors w-full sm:w-auto ${
                  equipmentData.status === 'online' 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                <PowerIcon />
                <span>เปิดใช้งาน</span>
              </button>
              
              {/* Maintenance Button */}
              <button 
                type="button"
                className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 px-3 py-3 sm:py-2.5 bg-amber-100 hover:bg-amber-200 active:bg-amber-300 text-amber-700 rounded-xl sm:rounded-full text-sm font-medium transition-colors w-full sm:w-auto"
              >
                <ToolIcon />
                <span>ซ่อมบำรุง</span>
              </button>
            </div>
          </div>
          
          {/* Body */}
          <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Control Status Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🎮</span>
                <h3 className="font-bold text-slate-800 text-sm sm:text-base">สถานะการควบคุม</h3>
              </div>
              
              {/* Remote/Local Toggle */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  equipmentData.controlMode === 'remote' 
                    ? 'bg-emerald-50 border-2 border-emerald-400' 
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-200'
                }`}>
                  <WifiIcon active={equipmentData.controlMode === 'remote'} />
                  <span className={`font-medium text-sm ${equipmentData.controlMode === 'remote' ? 'text-emerald-600' : 'text-slate-500'}`}>Remote</span>
                </button>
                <button className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  equipmentData.controlMode === 'local' 
                    ? 'bg-emerald-50 border-2 border-emerald-400' 
                    : 'bg-slate-50 border-2 border-transparent hover:border-slate-200'
                }`}>
                  <WifiOffIcon />
                  <span className={`font-medium text-sm ${equipmentData.controlMode === 'local' ? 'text-emerald-600' : 'text-slate-500'}`}>Local</span>
                </button>
              </div>
              
              {/* Dial Visualization */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center shadow-inner relative">
                  <div className="w-16 h-16 sm:w-18 sm:h-18 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full shadow-lg flex items-center justify-center">
                    <div className="w-3 h-8 sm:w-4 sm:h-10 bg-slate-600 rounded-full transform -rotate-45 origin-bottom" />
                  </div>
                </div>
              </div>
              
              {/* Operation Mode */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⚙️</span>
                <h4 className="font-semibold text-slate-700 text-sm">กำหนดการควบคุม</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className={`py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  equipmentData.operationMode === 'auto'
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}>
                  <span>🤖</span> Auto
                </button>
                <button className={`py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  equipmentData.operationMode === 'manual'
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}>
                  <span>👆</span> Manual
                </button>
              </div>
            </div>
            
            {/* System Status Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔧</span>
                  <h3 className="font-bold text-slate-800 text-sm sm:text-base">สถานะระบบ</h3>
                </div>
                <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition-all flex items-center gap-1">
                  <span>⏱️</span> ตั้งค่าเวลาพักเครื่อง
                </button>
              </div>
              
              {/* Current Status */}
              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-slate-600 text-sm">สถานะปัจจุบัน</span>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="font-medium text-emerald-600 text-sm">กำลังทำงาน</span>
                </div>
              </div>
              
              {/* Runtime */}
              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-slate-600 text-sm">ระยะเวลาการทำงาน</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800 text-xs sm:text-sm">{equipmentData.runtime.minutes}:53 นาที | {equipmentData.runtime.hours}:16:33 ชั่วโมง</span>
                  <button className="text-emerald-500 hover:text-emerald-600">
                    <RefreshIcon />
                  </button>
                </div>
              </div>
              
              {/* Signal Status */}
              <div className="py-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    equipmentData.signalStatus === 'normal' ? 'bg-emerald-100' : 'bg-red-100'
                  }`}>
                    <WifiIcon active={equipmentData.signalStatus === 'normal'} />
                  </div>
                  <span className={`font-medium text-sm ${
                    equipmentData.signalStatus === 'normal' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {equipmentData.signalStatus === 'normal' ? 'สัญญาณปกติ' : 'สัญญาณผิดปกติ'}
                  </span>
                </div>
                
                {/* Equipment Visual */}
                <div className="flex justify-center py-2">
                  <div className="text-5xl sm:text-6xl">🏭</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button className="w-full py-2.5 bg-emerald-50 text-emerald-600 rounded-xl font-medium text-sm hover:bg-emerald-100 transition-all flex items-center justify-center gap-2 border border-emerald-200">
                  <RefreshIcon /> Refresh
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-2.5 bg-slate-100 text-slate-600 rounded-xl font-medium text-sm hover:bg-slate-200 transition-all">Reset Cooldown</button>
                  <button className="py-2.5 bg-slate-100 text-slate-600 rounded-xl font-medium text-sm hover:bg-slate-200 transition-all">Overload Reset</button>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <button className="py-2.5 bg-slate-50 text-slate-600 rounded-xl font-medium text-xs hover:bg-slate-100 transition-all border border-slate-200">สลับเปิด-ปิด</button>
                  <button className="py-2.5 bg-slate-50 text-slate-600 rounded-xl font-medium text-xs hover:bg-slate-100 transition-all border border-slate-200">ตารางเวลา</button>
                  <button className="py-2.5 bg-emerald-500 text-white rounded-xl font-medium text-xs hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200">ระดับลูกลอย</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Chat Modal */}
      <ChatModal 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        selectedDevice={selectedDevice}
      />
    </>
  );
};

export default ProcessVisualization;
