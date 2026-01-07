/**
 * Form Validation Utilities
 */

import { MESSAGES } from '../constants';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate username
 */
export const validateUsername = (username: string): ValidationResult => {
  if (!username) {
    return {
      isValid: false,
      error: MESSAGES.AUTH.VALIDATION.USERNAME_REQUIRED,
    };
  }
  
  if (username.length < 2) {
    return {
      isValid: false,
      error: MESSAGES.AUTH.VALIDATION.USERNAME_INVALID,
    };
  }
  
  return { isValid: true };
};

/**
 * Validate password
 */
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return {
      isValid: false,
      error: MESSAGES.AUTH.VALIDATION.PASSWORD_REQUIRED,
    };
  }
  
  if (password.length < 4) {
    return {
      isValid: false,
      error: MESSAGES.AUTH.VALIDATION.PASSWORD_MIN_LENGTH,
    };
  }
  
  return { isValid: true };
};
