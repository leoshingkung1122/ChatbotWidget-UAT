import React, { useState, useEffect } from 'react';
import { getAccessToken, getUserDataCache } from '../utils/storage';

interface EmbeddedFile {
  id: string;
  filename: string;
  file_type: string;
  file_size?: number;
  uploaded_at: string;
  uploaded_by?: string;
  chunk_count: number;
}

interface EmbeddedFilesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// TODO: Replace with actual n8n webhook URL for querying embedded files
const QUERY_EMBEDDED_FILES_URL = 'https://workflow.qualitybrain.tech/webhook/embedded-files-list';

const FileTypeIcon: React.FC<{ type: string }> = ({ type }) => {
  const iconConfig: Record<string, { bg: string; icon: string }> = {
    csv: { bg: 'bg-emerald-100 text-emerald-600', icon: '📊' },
    docx: { bg: 'bg-blue-100 text-blue-600', icon: '📄' },
    txt: { bg: 'bg-slate-100 text-slate-600', icon: '📝' },
    json: { bg: 'bg-amber-100 text-amber-600', icon: '{ }' },
    default: { bg: 'bg-purple-100 text-purple-600', icon: '📁' },
  };
  
  const config = iconConfig[type] || iconConfig.default;
  
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.bg}`}>
      <span className="text-lg">{config.icon}</span>
    </div>
  );
};

const EmbeddedFilesModal: React.FC<EmbeddedFilesModalProps> = ({ isOpen, onClose }) => {
  const [files, setFiles] = useState<EmbeddedFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchEmbeddedFiles();
    }
  }, [isOpen]);

  const fetchEmbeddedFiles = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const userDataCache = getUserDataCache();
      const token = getAccessToken();
      
      const response = await fetch(QUERY_EMBEDDED_FILES_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({
          user_id: userDataCache?.user?.user_id || '',
          action: 'list_embedded_files',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Handle different response formats
      const fileList = Array.isArray(data) ? data : data.files || data.data || [];
      setFiles(fileList);
      
    } catch (err) {
      console.error('Error fetching embedded files:', err);
      setError('ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
      
      // Mock data for development
      setFiles([
        {
          id: '1',
          filename: 'คู่มือการใช้งานระบบ.docx',
          file_type: 'docx',
          uploaded_at: '2026-01-10T10:30:00Z',
          uploaded_by: 'admin',
          chunk_count: 35,
        },
        {
          id: '2',
          filename: 'ข้อมูลเซ็นเซอร์.csv',
          file_type: 'csv',
          uploaded_at: '2026-01-09T14:20:00Z',
          uploaded_by: 'operator1',
          chunk_count: 120,
        },
        {
          id: '3',
          filename: 'configuration.json',
          file_type: 'json',
          uploaded_at: '2026-01-08T09:00:00Z',
          uploaded_by: 'admin',
          chunk_count: 8,
        },
        {
          id: '4',
          filename: 'บันทึกการบำรุงรักษา.txt',
          file_type: 'txt',
          uploaded_at: '2026-01-07T16:45:00Z',
          uploaded_by: 'technician',
          chunk_count: 28,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filteredFiles = files.filter(file => 
    file.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
    file.file_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-fadeIn max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 px-6 py-5 relative overflow-hidden shrink-0">
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <div>
                <h2 className="text-white font-bold text-xl">ไฟล์ที่ Embedded แล้ว</h2>
                <p className="text-white/70 text-sm mt-0.5">
                  รายการไฟล์ทั้งหมดที่ถูกแปลงเป็น Vector Embeddings
                </p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2.5 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search & Stats Bar */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="ค้นหาชื่อไฟล์..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600">{files.length}</p>
                <p className="text-xs text-slate-500">ไฟล์ทั้งหมด</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-600">
                  {files.reduce((acc, f) => acc + f.chunk_count, 0)}
                </p>
                <p className="text-xs text-slate-500">Chunks</p>
              </div>
            </div>
            
            {/* Refresh Button */}
            <button
              onClick={fetchEmbeddedFiles}
              disabled={isLoading}
              className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              <svg className={`w-5 h-5 text-slate-600 ${isLoading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin mb-4" />
              <p className="text-slate-500">กำลังโหลดข้อมูล...</p>
            </div>
          ) : error && files.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-slate-600 font-medium mb-2">{error}</p>
              <button
                onClick={fetchEmbeddedFiles}
                className="text-indigo-600 text-sm hover:underline"
              >
                ลองใหม่อีกครั้ง
              </button>
            </div>
          ) : filteredFiles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-slate-600 font-medium">
                {searchTerm ? 'ไม่พบไฟล์ที่ค้นหา' : 'ยังไม่มีไฟล์ที่ถูก Embedded'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFiles.map((file) => (
                <div 
                  key={file.id}
                  className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:shadow-md hover:border-indigo-200 transition-all group"
                >
                  <FileTypeIcon type={file.file_type} />
                  
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                      {file.filename}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                      <span className="uppercase font-medium text-slate-500">{file.file_type}</span>
                      <span>•</span>
                      {file.file_size && (
                        <>
                          <span>{formatFileSize(file.file_size)}</span>
                          <span>•</span>
                        </>
                      )}
                      <span>{formatDate(file.uploaded_at)}</span>
                      {file.uploaded_by && (
                        <>
                          <span>•</span>
                          <span>โดย {file.uploaded_by}</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-lg font-bold text-indigo-600">{file.chunk_count}</p>
                      <p className="text-xs text-slate-400">chunks</p>
                    </div>
                    
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
          <p className="text-sm text-slate-500">
            {error && (
              <span className="text-amber-600 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                แสดงข้อมูลตัวอย่าง (กรุณาตั้งค่า API endpoint)
              </span>
            )}
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-300 transition-colors"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmbeddedFilesModal;
