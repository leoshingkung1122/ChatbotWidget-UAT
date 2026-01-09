import React, { useState } from 'react';
import ChatModal from './ChatModal';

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

const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

interface EquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipmentData?: {
    name: string;
    type: string;
    status: 'online' | 'offline' | 'maintenance';
    controlMode: 'remote' | 'local';
    operationMode: 'auto' | 'manual';
    runtime: {
      minutes: number;
      hours: number;
    };
    signalStatus: 'normal' | 'warning' | 'error';
  };
}

const defaultEquipmentData = {
  name: 'เครื่องเติมอากาศ : EJ-8',
  type: 'ถังเติมอากาศ',
  status: 'online' as const,
  controlMode: 'remote' as const,
  operationMode: 'auto' as const,
  runtime: {
    minutes: 44,
    hours: 601,
  },
  signalStatus: 'normal' as const,
};

const EquipmentModal: React.FC<EquipmentModalProps> = ({ 
  isOpen, 
  onClose,
  equipmentData = defaultEquipmentData 
}) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className="relative w-full max-w-3xl max-h-[90vh] bg-gradient-to-br from-white to-slate-50 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-white px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🏭</span>
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-800">{equipmentData.name}</h2>
                <p className="text-xs sm:text-sm text-slate-500">{equipmentData.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Chat Button */}
              <button
                onClick={() => setIsChatOpen(true)}
                className="p-2 sm:p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                title="เปิดแชท AI"
              >
                <ChatBubbleIcon className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium">แชท AI</span>
              </button>
              
              {/* Status Buttons */}
              <button className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 transition-all ${
                equipmentData.status === 'online' 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
                  : 'bg-slate-200 text-slate-600'
              }`}>
                <PowerIcon />
                <span className="hidden sm:inline">เปิดใช้งาน</span>
              </button>
              <button className="px-3 sm:px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-amber-200 transition-all">
                <ToolIcon />
                <span className="hidden sm:inline">ซ่อมบำรุง</span>
              </button>
              
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-xl transition-colors ml-2"
              >
                <CloseIcon className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400" />
              </button>
            </div>
          </div>
          
          {/* Body */}
          <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 overflow-y-auto max-h-[calc(90vh-80px)]">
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
                    : 'bg-slate-50 border-2 border-transparent'
                }`}>
                  <WifiIcon active={equipmentData.controlMode === 'remote'} />
                  <span className={`font-medium text-sm ${equipmentData.controlMode === 'remote' ? 'text-emerald-600' : 'text-slate-500'}`}>Remote</span>
                </button>
                <button className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  equipmentData.controlMode === 'local' 
                    ? 'bg-emerald-50 border-2 border-emerald-400' 
                    : 'bg-slate-50 border-2 border-transparent'
                }`}>
                  <WifiOffIcon />
                  <span className={`font-medium text-sm ${equipmentData.controlMode === 'local' ? 'text-emerald-600' : 'text-slate-500'}`}>Local</span>
                </button>
              </div>
              
              {/* Dial Visualization */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center shadow-inner relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full shadow-lg flex items-center justify-center">
                    <div className="w-3 h-10 sm:w-4 sm:h-12 bg-slate-600 rounded-full transform -rotate-45 origin-bottom" />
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
              <div className="flex items-center justify-between mb-4">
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
                  <span className="font-bold text-slate-800 text-sm">{equipmentData.runtime.minutes}:53 นาที | {equipmentData.runtime.hours}:16:33 ชั่วโมง</span>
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
                <div className="flex justify-center py-4">
                  <div className="text-6xl">🏭</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button className="w-full py-2.5 bg-emerald-50 text-emerald-600 rounded-xl font-medium text-sm hover:bg-emerald-100 transition-all flex items-center justify-center gap-2">
                  <RefreshIcon /> Refresh
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-2.5 bg-slate-100 text-slate-600 rounded-xl font-medium text-sm hover:bg-slate-200 transition-all">Reset Cooldown</button>
                  <button className="py-2.5 bg-slate-100 text-slate-600 rounded-xl font-medium text-sm hover:bg-slate-200 transition-all">Overload Reset</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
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
      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};

export default EquipmentModal;
