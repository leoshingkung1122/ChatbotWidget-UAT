import React, { useState, useRef, useCallback } from 'react';
import { getAccessToken, getUserDataCache } from '../utils/storage';

interface FileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UploadedFile {
  file: File;
  id: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

const UPLOAD_URL = 'https://workflow.qualitybrain.tech/form/0f9d287e-1c2f-4dad-b307-58a44e962c8c';
const ALLOWED_EXTENSIONS = ['csv', 'docx', 'txt', 'json'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const FileIcon: React.FC<{ extension: string }> = ({ extension }) => {
  const iconColors: Record<string, string> = {
    csv: 'text-emerald-500 bg-emerald-50',
    docx: 'text-blue-500 bg-blue-50',
    txt: 'text-slate-500 bg-slate-50',
    json: 'text-amber-500 bg-amber-50',
  };
  
  const iconSymbols: Record<string, string> = {
    csv: '📊',
    docx: '📄',
    txt: '📝',
    json: '{ }',
  };

  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColors[extension] || 'text-slate-500 bg-slate-50'}`}>
      <span className="text-lg">{iconSymbols[extension] || '📁'}</span>
    </div>
  );
};

const FileUploadModal: React.FC<FileUploadModalProps> = ({ isOpen, onClose }) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileExtension = (filename: string): string => {
    return filename.split('.').pop()?.toLowerCase() || '';
  };

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    const extension = getFileExtension(file.name);
    
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return { valid: false, error: `ไม่รองรับไฟล์ .${extension} (รองรับเฉพาะ CSV, DOCX, TXT, JSON)` };
    }
    
    if (file.size > MAX_FILE_SIZE) {
      return { valid: false, error: 'ไฟล์มีขนาดใหญ่เกิน 10MB' };
    }
    
    return { valid: true };
  };

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const filesToAdd: UploadedFile[] = [];
    
    Array.from(newFiles).forEach(file => {
      const validation = validateFile(file);
      filesToAdd.push({
        file,
        id: crypto.randomUUID(),
        status: validation.valid ? 'pending' : 'error',
        progress: 0,
        error: validation.error,
      });
    });
    
    setFiles(prev => [...prev, ...filesToAdd]);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  }, [addFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [addFiles]);

  const removeFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const uploadFile = async (uploadedFile: UploadedFile): Promise<void> => {
    const formData = new FormData();
    formData.append('file', uploadedFile.file);
    
    // Add user info
    const userDataCache = getUserDataCache();
    const token = getAccessToken();
    
    formData.append('user_id', userDataCache?.user?.user_id || '');
    formData.append('user_name', userDataCache?.user?.username || '');
    formData.append('token', token || '');
    
    // Add filename for metadata tracking
    formData.append('filename', uploadedFile.file.name);
    formData.append('file_type', getFileExtension(uploadedFile.file.name));
    formData.append('file_size', uploadedFile.file.size.toString());
    formData.append('uploaded_at', new Date().toISOString());

    try {
      setFiles(prev => prev.map(f => 
        f.id === uploadedFile.id ? { ...f, status: 'uploading' as const, progress: 0 } : f
      ));

      const response = await fetch(UPLOAD_URL, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
      }

      setFiles(prev => prev.map(f => 
        f.id === uploadedFile.id ? { ...f, status: 'success' as const, progress: 100 } : f
      ));
    } catch (error) {
      console.error('Upload error:', error);
      setFiles(prev => prev.map(f => 
        f.id === uploadedFile.id ? { 
          ...f, 
          status: 'error' as const, 
          error: 'อัพโหลดไม่สำเร็จ กรุณาลองใหม่' 
        } : f
      ));
    }
  };

  const handleUploadAll = async () => {
    const pendingFiles = files.filter(f => f.status === 'pending');
    if (pendingFiles.length === 0) return;

    setIsUploading(true);
    
    for (const file of pendingFiles) {
      await uploadFile(file);
    }
    
    setIsUploading(false);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleClose = () => {
    if (!isUploading) {
      setFiles([]);
      onClose();
    }
  };

  if (!isOpen) return null;

  const pendingCount = files.filter(f => f.status === 'pending').length;
  const successCount = files.filter(f => f.status === 'success').length;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 px-6 py-5 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <h2 className="text-white font-bold text-xl">อัพโหลดไฟล์สำหรับ Embedding</h2>
                <p className="text-white/70 text-sm mt-0.5">รองรับไฟล์ CSV, DOCX, TXT, JSON (สูงสุด 10MB)</p>
              </div>
            </div>
            <button 
              onClick={handleClose}
              disabled={isUploading}
              className="bg-white/20 hover:bg-white/30 p-2.5 rounded-xl transition-colors disabled:opacity-50"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              isDragging 
                ? 'border-purple-500 bg-purple-50' 
                : 'border-slate-300 hover:border-purple-400 hover:bg-slate-50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".csv,.docx,.txt,.json"
              onChange={handleFileSelect}
              className="hidden"
            />
            
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-colors ${
              isDragging ? 'bg-purple-100' : 'bg-slate-100'
            }`}>
              <svg className={`w-8 h-8 ${isDragging ? 'text-purple-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15m0-3l-3-3m0 0l-3 3m3-3V15" />
              </svg>
            </div>
            
            <p className="text-slate-700 font-medium mb-1">
              {isDragging ? 'ปล่อยไฟล์ที่นี่' : 'ลากไฟล์มาวางที่นี่ หรือ คลิกเพื่อเลือกไฟล์'}
            </p>
            <p className="text-slate-400 text-sm">รองรับ CSV, DOCX, TXT, JSON</p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-6 space-y-3 max-h-64 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-slate-700">
                  ไฟล์ที่เลือก ({files.length})
                </h3>
                {successCount > 0 && (
                  <span className="text-emerald-600 text-sm font-medium">
                    ✓ อัพโหลดสำเร็จ {successCount} ไฟล์
                  </span>
                )}
              </div>
              
              {files.map(file => {
                const extension = getFileExtension(file.file.name);
                return (
                  <div 
                    key={file.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                      file.status === 'error' 
                        ? 'bg-red-50 border-red-200' 
                        : file.status === 'success'
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <FileIcon extension={extension} />
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 truncate">{file.file.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400">{formatFileSize(file.file.size)}</span>
                        <span className="text-xs text-slate-300">•</span>
                        <span className="text-xs uppercase font-medium text-slate-500">{extension}</span>
                        {file.status === 'uploading' && (
                          <>
                            <span className="text-xs text-slate-300">•</span>
                            <span className="text-xs text-purple-600 font-medium">กำลังอัพโหลด...</span>
                          </>
                        )}
                        {file.status === 'success' && (
                          <>
                            <span className="text-xs text-slate-300">•</span>
                            <span className="text-xs text-emerald-600 font-medium">✓ สำเร็จ</span>
                          </>
                        )}
                        {file.error && (
                          <>
                            <span className="text-xs text-slate-300">•</span>
                            <span className="text-xs text-red-500 font-medium">{file.error}</span>
                          </>
                        )}
                      </div>
                      
                      {/* Progress bar */}
                      {file.status === 'uploading' && (
                        <div className="mt-2 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                        </div>
                      )}
                    </div>
                    
                    {/* Remove button */}
                    {file.status !== 'uploading' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(file.id);
                        }}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4 text-slate-400 hover:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            onClick={handleClose}
            disabled={isUploading}
            className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors disabled:opacity-50"
          >
            ยกเลิก
          </button>
          <button
            onClick={handleUploadAll}
            disabled={pendingCount === 0 || isUploading}
            className={`px-6 py-2.5 font-medium rounded-xl transition-all flex items-center gap-2 ${
              pendingCount > 0 && !isUploading
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-200 hover:shadow-xl'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isUploading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                กำลังอัพโหลด...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                อัพโหลด {pendingCount > 0 ? `(${pendingCount} ไฟล์)` : ''}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileUploadModal;
