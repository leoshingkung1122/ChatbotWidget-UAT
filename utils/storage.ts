/**
 * Local Storage Utilities
 * เก็บ: access_token, language, user_data_cache
 */

import { STORAGE_KEYS, DEFAULT_LANGUAGE } from '../constants';

export interface UserData {
  user_id: string;
  username: string;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  gender: string | null;
  is_active: boolean;
  ORGS_id: string;
  role_ids: string[];
  created_at: string;
  updated_at: string;
  roles: string[];
  permissions: string[];
  id: string;
}

export interface UserDataCache {
  user: UserData;
}

// ===== Access Token =====
export const saveAccessToken = (token: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  } catch (error) {
    console.error('Failed to save access_token:', error);
  }
};

export const getAccessToken = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Failed to get access_token:', error);
    return null;
  }
};

export const hasAccessToken = (): boolean => {
  try {
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  } catch {
    return false;
  }
};

// ===== Language =====
export const saveLanguage = (lang: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  } catch (error) {
    console.error('Failed to save language:', error);
  }
};

export const getLanguage = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

// ===== User Data Cache =====
export const saveUserDataCache = (userData: UserData): void => {
  try {
    const cache: UserDataCache = { user: userData };
    localStorage.setItem(STORAGE_KEYS.USER_DATA_CACHE, JSON.stringify(cache));
  } catch (error) {
    console.error('Failed to save user_data_cache:', error);
  }
};

export const getUserDataCache = (): UserDataCache | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA_CACHE);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to get user_data_cache:', error);
    return null;
  }
};

// ===== Clear All Auth Data =====
export const clearAllAuthData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.LANGUAGE);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA_CACHE);
  } catch (error) {
    console.error('Failed to clear auth data:', error);
  }
};
