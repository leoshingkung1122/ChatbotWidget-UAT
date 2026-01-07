/**
 * Local Storage Utilities
 * เก็บเฉพาะ token อย่างเดียว
 */

import { STORAGE_KEYS } from '../constants';

/**
 * บันทึก token ลง localStorage
 */
export const saveAuthToken = (token: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};

/**
 * ดึง token จาก localStorage
 */
export const getAuthToken = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Failed to get token:', error);
    return null;
  }
};

/**
 * ลบ token จาก localStorage
 */
export const clearAuthToken = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Failed to clear token:', error);
  }
};

/**
 * ตรวจสอบว่ามี token หรือไม่
 */
export const hasStoredToken = (): boolean => {
  try {
    return !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch {
    return false;
  }
};
