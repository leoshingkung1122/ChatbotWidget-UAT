import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import FileUploadModal from './components/FileUploadModal';
import EmbeddedFilesModal from './components/EmbeddedFilesModal';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Component ที่ใช้ AuthContext
const AppContent: React.FC = () => {
  const { isAuthenticated, user, isLoading, logout } = useAuth();
  const [showMain, setShowMain] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isEmbeddedFilesModalOpen, setIsEmbeddedFilesModalOpen] = useState(false);

  // แสดง loading ขณะตรวจสอบ auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8F5F0] to-[#B8D4E8]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#4A90E2] border-t-transparent" />
          <p className="text-[#2C5282] font-medium">กำลังตรวจสอบสิทธิ์...</p>
        </div>
      </div>
    );
  }

  // ถ้ายังไม่ได้ login แสดงหน้า Login
  if (!isAuthenticated && !showMain) {
    return <Login onLoginSuccess={() => setShowMain(true)} />;
  }

  const handleLogout = () => {
    logout();
    setShowMain(false);
  };

  // ถ้า login แล้ว แสดงหน้าหลัก
  return (
    <>
      <Layout 
        user={user ? { username: user.username, fullName: user.full_name, roles: user.roles } : null}
        onLogout={handleLogout}
        onOpenUploadModal={() => setIsUploadModalOpen(true)}
        onOpenEmbeddedFilesModal={() => setIsEmbeddedFilesModalOpen(true)}
      >
        <Dashboard />
      </Layout>
      <FileUploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
      />
      <EmbeddedFilesModal 
        isOpen={isEmbeddedFilesModalOpen} 
        onClose={() => setIsEmbeddedFilesModalOpen(false)} 
      />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
