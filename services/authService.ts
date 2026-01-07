/**
 * Authentication Service for ChatBotWidget
 * API: https://wma-auth-uat.qualitybrain.tech
 */

import { API_CONFIG, MESSAGES } from '../constants';
import { decodeToken } from '../utils/jwt';
import { saveAuthToken } from '../utils/storage';

export interface LoginCredentials {
  username: string;
  password: string;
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
 * Login API call
 * POST /api/auth/login
 * Request: { username, password, org_name: "NKCH" }
 * Response 200: { access_token, token_type: "bearer" }
 * Response 401: { detail: "Incorrect username or password" }
 */
export const login = async (credentials: LoginCredentials) => {
  try {
    const requestBody: LoginRequest = {
      username: credentials.username,
      password: credentials.password,
      org_name: API_CONFIG.ORG_NAME,
    };

    console.log('Attempting login with:', { username: credentials.username, org_name: API_CONFIG.ORG_NAME });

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
      
      // Decode token to get user data
      const userData = decodeToken(token);
      console.log('Decoded user data:', userData);

      // Save only token to localStorage
      saveAuthToken(token);

      return {
        success: true,
        message: MESSAGES.AUTH.LOGIN.SUCCESS,
        user: {
          username: credentials.username,
          name: userData?.name || credentials.username,
          role: userData?.role,
          _id: userData?._id,
        },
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
