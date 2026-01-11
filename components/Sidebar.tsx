import React from 'react';

interface NavItem {
  label: string;
  icon: string;
  active: boolean;
}

interface UserInfo {
  username: string;
  fullName?: string;
  roles?: string[];
}

interface SidebarProps {
  navItems?: NavItem[];
  onNavItemClick?: (item: NavItem, index: number) => void;
  user?: UserInfo | null;
  onLogout?: () => void;
  onOpenUploadModal?: () => void;
  onOpenEmbeddedFilesModal?: () => void;
}

const defaultNavItems: NavItem[] = [
  { label: 'WMA MAP View', icon: '📍', active: false },
  { label: 'Control System', icon: '⚙️', active: true },
  { label: 'Energy Report', icon: '⚡', active: false },
  { label: 'Asset Management', icon: '📦', active: false },
  { label: 'History & Logs', icon: '📜', active: false },
  { label: 'System Analytics', icon: '📊', active: false },
  { label: 'Alerts & Notifications', icon: '🔔', active: false },
];

const Sidebar: React.FC<SidebarProps> = ({ 
  navItems = defaultNavItems, 
  onNavItemClick,
  user,
  onLogout,
  onOpenUploadModal,
  onOpenEmbeddedFilesModal
}) => {
  // แสดงชื่อ: full_name หรือ username
  const displayName = user?.fullName || user?.username || 'Guest';
  // แสดง role แรก
  const displayRole = user?.roles?.[0] || 'User';

  return (
    <div className="w-72 bg-[#e0f2fe]/40 backdrop-blur-md border-r border-slate-200 flex flex-col p-6 z-10 shadow-lg">
      {/* Logo Section */}
      <div className="mb-10 text-center">
        <div className="bg-[#10b981] w-16 h-16 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-200">
          <span className="text-white font-bold text-2xl">WMA</span>
        </div>
        <h1 className="text-slate-800 font-bold text-sm">Wastewater Management</h1>
        <p className="text-[#10b981] text-[10px] font-semibold tracking-tighter uppercase">Authority of Thailand</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3">
        {navItems.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => onNavItemClick?.(item, idx)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
              item.active 
                ? 'bg-[#10b981] text-white shadow-md shadow-emerald-100 translate-x-1' 
                : 'text-slate-600 hover:bg-white hover:text-[#10b981]'
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
        
        {/* Upload File for Embedding Menu */}
        {onOpenUploadModal && (
          <button 
            onClick={onOpenUploadModal}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-slate-600 hover:bg-gradient-to-r hover:from-violet-500 hover:to-purple-600 hover:text-white group"
          >
            <span className="group-hover:scale-110 transition-transform">📤</span>
            Upload Embedding
          </button>
        )}
        
        {/* View Embedded Files Menu */}
        {onOpenEmbeddedFilesModal && (
          <button 
            onClick={onOpenEmbeddedFilesModal}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-slate-600 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500 hover:text-white group"
          >
            <span className="group-hover:scale-110 transition-transform">🗄️</span>
            Embedded Files
          </button>
        )}
      </nav>

      {/* User Profile */}
      <div className="mt-auto bg-white/60 p-4 rounded-3xl border border-white/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            <img src="https://picsum.photos/seed/user/40" alt="Avatar" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold text-slate-800 truncate">{displayName}</p>
            <p className="text-[10px] text-slate-400 truncate">{displayRole}</p>
          </div>
        </div>
        {onLogout && (
          <button
            onClick={onLogout}
            className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium transition-colors border border-red-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            ออกจากระบบ
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
