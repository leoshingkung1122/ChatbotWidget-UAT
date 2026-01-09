/**
 * JWT Token Utilities
 * จัดการ JWT token: decode, validate
 */

import { getAccessToken } from './storage';

export interface JWTPayload {
  _id?: string;
  sub?: string;
  email?: string;
  name?: string;
  username?: string;
  full_name?: string;
  role?: string;
  roles?: string[];
  permissions?: string[];
  user_id?: string;
  org_id?: string;
  org_name?: string;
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
 * ตรวจสอบว่ามี valid token หรือไม่
 */
export const hasValidToken = (): boolean => {
  const token = getAccessToken();
  if (!token) return false;
  
  return !isTokenExpired(token);
};

/**
 * ดึง org_name จาก token
 */
export const getOrgNameFromToken = (): string | null => {
  const token = getAccessToken();
  if (!token) return null;
  
  const decoded = decodeToken(token);
  return decoded?.org_name || null;
};

/**
 * ดึง username จาก token
 */
export const getUsernameFromToken = (): string | null => {
  const token = getAccessToken();
  if (!token) return null;
  
  const decoded = decodeToken(token);
  return decoded?.username || null;
};

/**
 * ดึง payload ทั้งหมดจาก token ใน storage
 */
export const getTokenPayload = (): JWTPayload | null => {
  const token = getAccessToken();
  if (!token) return null;
  
  return decodeToken(token);
};
