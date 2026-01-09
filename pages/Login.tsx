/**
 * Login Page for ChatBotWidget
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { login as loginService } from '../services/authService';
import { validateUsername as validateUsernameUtil, validatePassword as validatePasswordUtil } from '../utils/validation';
import { MESSAGES, ORGANIZATIONS, type OrganizationValue } from '../constants';

// Icons (inline SVG components)
const DropletIcon = () => (
  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.97 0-9-4.03-9-9 0-3.87 6-9 9-12 3 3 9 8.13 9 12 0 4.97-4.03 9-9 9z" />
  </svg>
);

const UserIcon = ({ error }: { error?: boolean }) => (
  <svg className={`h-5 w-5 transition-colors ${error ? 'text-red-500' : 'text-[#A0AEC0]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const LockIcon = ({ error }: { error?: boolean }) => (
  <svg className={`h-5 w-5 transition-colors ${error ? 'text-red-500' : 'text-[#A0AEC0]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg className="h-5 w-5 text-red-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const BuildingIcon = () => (
  <svg className="h-5 w-5 text-[#A0AEC0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="h-5 w-5 text-[#A0AEC0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

interface LoginProps {
  onLoginSuccess: () => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [orgName, setOrgName] = useState<OrganizationValue>(ORGANIZATIONS[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [touched, setTouched] = useState({ username: false, password: false });
  const [successMessage, setSuccessMessage] = useState('');
  const { login } = useAuth();

  const validateUsername = (value: string) => {
    const result = validateUsernameUtil(value);
    setUsernameError(result.error || '');
    return result.isValid;
  };

  const validatePassword = (value: string) => {
    const result = validatePasswordUtil(value);
    setPasswordError(result.error || '');
    return result.isValid;
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value);
    if (usernameError) {
      setUsernameError('');
    }
    if (touched.username) {
      validateUsername(value);
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError) {
      setPasswordError('');
    }
    if (touched.password) {
      validatePassword(value);
    }
  };

  const handleUsernameBlur = () => {
    setTouched({ ...touched, username: true });
    validateUsername(username);
  };

  const handlePasswordBlur = () => {
    setTouched({ ...touched, password: true });
    validatePassword(password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setTouched({ username: true, password: true });
    
    const isUsernameValid = validateUsername(username);
    const isPasswordValid = validatePassword(password);

    await new Promise(resolve => setTimeout(resolve, 0));

    if (!isUsernameValid || !isPasswordValid) {
      setError(MESSAGES.AUTH.VALIDATION.FORM_INVALID);
      return;
    }

    setError('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      console.log('Attempting login with:', { username, orgName });
      const result = await loginService({ username, password, org_name: orgName });
      
      console.log('Login success:', result);
      login(result.user);
      
      setError('');
      setSuccessMessage(result.message);
      
      setTimeout(() => {
        onLoginSuccess();
      }, 1000);
    } catch (err) {
      console.error('Login error:', err);
      
      let errorMessage = 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง';
      
      if (err instanceof Error) {
        errorMessage = err.message || errorMessage;
      } else if (typeof err === 'string') {
        errorMessage = err;
      }
      
      if (!errorMessage || errorMessage.trim() === '') {
        errorMessage = 'เข้าสู่ระบบไม่สำเร็จ กรุณาตรวจสอบอีเมลและรหัสผ่านอีกครั้ง';
      }
      
      setSuccessMessage('');
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#E8F5F0] to-[#B8D4E8]">
      {/* Left Column - Promo Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#4A90E2] via-[#3B7BC4] to-[#2C5282]">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <div className="max-w-md">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-10">
              <div className="h-14 w-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl">
                <DropletIcon />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">WMA</span>
                <span className="text-sm text-[#B8D4E8]">Wastewater Management</span>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold mb-6 leading-tight">
              เข้าสู่โลกแห่ง
              <span className="block text-transparent bg-gradient-to-r from-[#A8E6CF] to-[#E8F5F0] bg-clip-text mt-2">
                การจัดการน้ำเสีย
              </span>
              <span className="block text-2xl mt-2">อย่างมืออาชีพ</span>
            </h1>
            
            <p className="text-xl text-[#B8D4E8] mb-10 leading-relaxed">
              ระบบบริหารจัดการน้ำเสียที่ทันสมัย ปลอดภัย และเชื่อถือได้
              เพื่อสิ่งแวดล้อมที่ยั่งยืน
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="h-3 w-3 rounded-full bg-[#48C774] animate-pulse"></div>
                <span className="text-[#E8F5F0] group-hover:text-white transition-colors">ระบบที่ทันสมัยและปลอดภัย</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="h-3 w-3 rounded-full bg-[#48C774] animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <span className="text-[#E8F5F0] group-hover:text-white transition-colors">เข้าถึงข้อมูลได้ทุกที่ทุกเวลา</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="h-3 w-3 rounded-full bg-[#48C774] animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                <span className="text-[#E8F5F0] group-hover:text-white transition-colors">รองรับมาตรฐานสากล ISO 14001</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="flex-1 lg:w-1/2 flex items-center justify-center p-8 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center justify-center space-x-3 mb-8">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#2C5282] flex items-center justify-center shadow-lg">
                <DropletIcon />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#2C5282]">WMA</span>
                <span className="text-xs text-[#4A5568]">Wastewater Management</span>
              </div>
            </div>

            {/* Logo for Desktop */}
            <div className="hidden lg:flex items-center justify-center mb-8">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#4A90E2] to-[#2C5282] flex items-center justify-center shadow-xl shadow-[#4A90E2]/30">
                <DropletIcon />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-[#2C5282] mb-3">
              ศูนย์บริหารจัดการน้ำเสีย
            </h2>
            <p className="text-lg text-[#4A90E2] font-medium mb-2">
              WASTEWATER MANAGEMENT AUTHORITY
            </p>
            <p className="text-[#4A5568] mt-4">
              ยินดีต้อนรับ! กรุณาเข้าสู่ระบบเพื่อดำเนินการต่อ
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {successMessage && !error && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-200 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-green-600 font-medium">{successMessage}</p>
                </div>
              </div>
            )}
            
            {error && typeof error === 'string' && error.trim().length > 0 && (
              <div 
                className="p-4 rounded-xl bg-red-50 border-2 border-red-400 shadow-lg"
                role="alert"
                aria-live="assertive"
                style={{ backgroundColor: '#FEF2F2', borderColor: '#F87171' }}
              >
                <div className="flex items-start gap-3">
                  <AlertCircleIcon />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-red-800 mb-1">เกิดข้อผิดพลาด</p>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-semibold text-[#2C5282]">
                Username
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <UserIcon error={!!usernameError} />
                </div>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => handleUsernameChange(e.target.value)}
                  onBlur={handleUsernameBlur}
                  required
                  disabled={isLoading}
                  className={`w-full pl-12 h-12 bg-[#F7FAFC] rounded-xl text-[#2C5282] placeholder:text-[#A0AEC0] transition-colors border ${
                    usernameError 
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                      : 'border-[#E2E8F0] focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20'
                  } outline-none`}
                />
              </div>
              {usernameError && (
                <div className="flex items-center gap-2 text-sm text-red-600 mt-1">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{usernameError}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-[#2C5282]">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <LockIcon error={!!passwordError} />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  onBlur={handlePasswordBlur}
                  required
                  disabled={isLoading}
                  className={`w-full pl-12 h-12 bg-[#F7FAFC] rounded-xl text-[#2C5282] placeholder:text-[#A0AEC0] transition-colors border ${
                    passwordError 
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                      : 'border-[#E2E8F0] focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20'
                  } outline-none`}
                />
              </div>
              {passwordError && (
                <div className="flex items-center gap-2 text-sm text-red-600 mt-1">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{passwordError}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="organization" className="text-sm font-semibold text-[#2C5282]">
                Organization
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <BuildingIcon />
                </div>
                <select
                  id="organization"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value as OrganizationValue)}
                  disabled={isLoading}
                  className="w-full pl-12 pr-10 h-12 bg-[#F7FAFC] rounded-xl text-[#2C5282] transition-colors border border-[#E2E8F0] focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 outline-none appearance-none cursor-pointer"
                >
                  {ORGANIZATIONS.map((org) => (
                    <option key={org.value} value={org.value}>
                      {org.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronDownIcon />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#48C774] hover:bg-[#3BA55C] text-white font-semibold py-4 text-base rounded-xl shadow-lg shadow-[#48C774]/30 hover:shadow-xl hover:shadow-[#48C774]/40 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>กำลังเข้าสู่ระบบ...</span>
                </div>
              ) : (
                <span className="text-lg">Sign in</span>
              )}
            </button>
          </form>

          {/* Powered by */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[#A0AEC0]">
              Powered by Quality Brain
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
