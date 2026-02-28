// services/auth.service.ts
import api from '../utils/api';
import { LoginCredentials, RegisterCredentials, ApiResponse, User } from '../types/auth.types';

interface AuthData {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthData>> {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  async register(credentials: RegisterCredentials): Promise<ApiResponse<AuthData>> {
    const response = await api.post('/auth/register', credentials);
    return response.data;
  },

  async logout(refreshToken: string): Promise<void> {
    await api.post('/auth/logout', { refreshToken });
  },

  async forgotPassword(email: string): Promise<ApiResponse> {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  async refreshToken(refreshToken: string): Promise<ApiResponse<{ accessToken: string }>> {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data;
  },
};
