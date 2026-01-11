import React from 'react';
import Sidebar from './Sidebar';

interface UserInfo {
  username: string;
  fullName?: string;
  roles?: string[];
}

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
  showTopBar?: boolean;
  user?: UserInfo | null;
  onLogout?: () => void;
  onOpenUploadModal?: () => void;
  onOpenEmbeddedFilesModal?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  showSidebar = true,
  showTopBar = true,
  user,
  onLogout,
  onOpenUploadModal,
  onOpenEmbeddedFilesModal
}) => {
  return (
    <div className="relative min-h-screen bg-[#f1f5f9] overflow-hidden flex font-sans">
      {/* Sidebar */}
      {showSidebar && <Sidebar user={user} onLogout={onLogout} onOpenUploadModal={onOpenUploadModal} onOpenEmbeddedFilesModal={onOpenEmbeddedFilesModal} />}

      {/* Main Content Area */}
      {children}

      {/* Top decoration bar */}
      {showTopBar && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-500 z-50"></div>
      )}
    </div>
  );
};

export default Layout;
