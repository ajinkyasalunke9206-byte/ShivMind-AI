// types/auth.types.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  avatar?: string;
  bio?: string;
  company?: string;
  jobTitle?: string;
  phone?: string;
  plan: 'FREE' | 'PRO' | 'ENTERPRISE';
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  analytics?: UserAnalytics;
}

export interface UserAnalytics {
  totalRequests: number;
  successRequests: number;
  failedRequests: number;
  tokensUsed: number;
  lastActivityAt: string | null;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}
