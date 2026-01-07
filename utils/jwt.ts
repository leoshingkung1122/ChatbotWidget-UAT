/**
 * JWT Token Utilities
 * จัดการ JWT token: decode, validate
 */

import { STORAGE_KEYS } from '../constants';

export interface JWTPayload {
  _id?: string;
  sub?: string;
  email?: string;
  name?: string;
  username?: string;
  role?: string;
  iat?: number;
  exp?: number;
}

/**
 * Decode JWT token เพื่อดึงข้อมูล payload (without library)
 */
export const decodeToken = (token: string): JWTPayload | null => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }
    
    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
};

/**
 * ตรวจสอบว่า token หมดอายุหรือไม่
 */
export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = decodeToken(token);
    if (!decoded || !decoded.exp) return false;
    
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch {
    return true;
  }
};

/**
 * ดึงข้อมูล token จาก localStorage และ decode
 */
export const getTokenData = (): JWTPayload | null => {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (!token) return null;
  
  if (isTokenExpired(token)) {
    console.warn('Token has expired');
    return null;
  }
  
  return decodeToken(token);
};

/**
 * ตรวจสอบว่ามี valid token หรือไม่
 */
export const hasValidToken = (): boolean => {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (!token) return false;
  
  return !isTokenExpired(token);
};

/**
 * ดึงข้อมูล user จาก token
 */
export const getUserFromToken = () => {
  const tokenData = getTokenData();
  if (!tokenData) return null;
  
  return {
    id: tokenData._id || tokenData.sub,
    username: tokenData.username || tokenData.name,
    name: tokenData.name,
    role: tokenData.role,
  };
};
