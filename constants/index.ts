/**
 * Constants for ChatBotWidget
 */

// Organization list for dropdown
export const ORGANIZATIONS = [
  { value: 'nkch', label: 'NKCH' },
  { value: 'bangpla', label: 'Bang Pla' },
  { value: 'banbueng', label: 'Ban Bueng' },
  { value: 'raiking', label: 'Rai King' },
  { value: 'phrae', label: 'Phrae' },
] as const;

export type OrganizationValue = typeof ORGANIZATIONS[number]['value'];

export const API_CONFIG = {
  BASE_URL: 'https://wma-auth-uat.qualitybrain.tech',
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/api/auth/login',
      LOGOUT: '/api/auth/logout',
      VERIFY_PASSWORD: '/api/auth/verify-password',
    },
    USERS: {
      SELF: '/api/users/self',
    },
  },
  // Fixed org_name for NKCH
  ORG_NAME: 'NKCH',
} as const;

export const API_TIMEOUT = 30000; // 30 seconds

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  LANGUAGE: 'language',
  USER_DATA_CACHE: 'user_data_cache',
} as const;

export const DEFAULT_LANGUAGE = 'th';

export const MESSAGES = {
  AUTH: {
    LOGIN: {
      SUCCESS: 'เข้าสู่ระบบสำเร็จ! กำลังนำคุณไปหน้าแชท...',
      FAILED: 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      INVALID_CREDENTIALS: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
      NETWORK_ERROR: 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้',
    },
    VALIDATION: {
      FORM_INVALID: 'กรุณากรอกข้อมูลให้ถูกต้องและครบถ้วน',
      USERNAME_REQUIRED: 'กรุณากรอกชื่อผู้ใช้',
      USERNAME_INVALID: 'ชื่อผู้ใช้ไม่ถูกต้อง',
      PASSWORD_REQUIRED: 'กรุณากรอกรหัสผ่าน',
      PASSWORD_MIN_LENGTH: 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร',
    },
  },
  LOADING: {
    CHECKING_AUTH: 'กำลังตรวจสอบสิทธิ์...',
    LOGGING_IN: 'กำลังเข้าสู่ระบบ...',
  },
} as const;
