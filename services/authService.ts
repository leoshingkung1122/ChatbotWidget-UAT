/**
 * Authentication Service for ChatBotWidget
 * API: https://wma-auth-uat.qualitybrain.tech
 */

import { API_CONFIG, MESSAGES, DEFAULT_LANGUAGE } from '../constants';
import { 
  saveAccessToken, 
  saveLanguage, 
  saveUserDataCache,
  getAccessToken,
  UserData 
} from '../utils/storage';

export interface LoginCredentials {
  username: string;
  password: string;
  org_name: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  org_name: string;
}

export interface AuthResponse {
  access_token?: string;
  token_type?: string;
  detail?: string;
}

/**
 * Fetch user data from /api/users/self
 */
const fetchUserSelf = async (token: string): Promise<UserData> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.SELF}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }

  return response.json();
};

/**
 * Login API call
 * 1. POST /api/auth/login -> get access_token
 * 2. GET /api/users/self -> get user data
 * 3. Save to localStorage: access_token, language, user_data_cache
 */
export const login = async (credentials: LoginCredentials) => {
  try {
    const requestBody: LoginRequest = {
      username: credentials.username,
      password: credentials.password,
      org_name: credentials.org_name,
    };

    console.log('Attempting login with:', { username: credentials.username, org_name: credentials.org_name });

    // Step 1: Login to get token
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const data: AuthResponse = await response.json();
    console.log('Login response:', data);

    // Handle 401 - Incorrect username or password
    if (response.status === 401) {
      throw new Error(data.detail || MESSAGES.AUTH.LOGIN.INVALID_CREDENTIALS);
    }

    // Handle 422 - Validation Error
    if (response.status === 422) {
      throw new Error(MESSAGES.AUTH.VALIDATION.FORM_INVALID);
    }

    // Handle success
    if (response.ok && data.access_token) {
      const token = data.access_token;

      // Step 2: Fetch user data using token
      console.log('Fetching user data...');
      const userData = await fetchUserSelf(token);
      console.log('User data:', userData);

      // Step 3: Save to localStorage
      saveAccessToken(token);
      saveLanguage(DEFAULT_LANGUAGE);
      saveUserDataCache(userData);

      return {
        success: true,
        message: MESSAGES.AUTH.LOGIN.SUCCESS,
        user: userData,
      };
    }

    throw new Error(data.detail || MESSAGES.AUTH.LOGIN.FAILED);
  } catch (error) {
    console.error('Login error:', error);
    
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error(MESSAGES.AUTH.LOGIN.NETWORK_ERROR);
    }
    
    if (error instanceof Error) {
      throw error;
    }
    
    throw new Error(MESSAGES.AUTH.LOGIN.FAILED);
  }
};
