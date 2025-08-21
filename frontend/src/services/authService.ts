import { 
  LoginRequest, 
  UserRegistrationRequest, 
  AuthResponse,
  ApiSuccess 
} from '@/types/shared'
import { apiClient } from './apiClient'

class AuthService {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiSuccess>('/auth/login', credentials)
    return response.data.data
  }

  async register(userData: UserRegistrationRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiSuccess>('/auth/register', userData)
    return response.data.data
  }

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout')
  }

  async refreshToken(refreshToken: string): Promise<{ token: string; refresh_token: string }> {
    const response = await apiClient.post<ApiSuccess>('/auth/refresh', {
      refresh_token: refreshToken,
    })
    return response.data.data
  }

  async forgotPassword(email: string): Promise<void> {
    await apiClient.post('/auth/forgot-password', { email })
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await apiClient.post('/auth/reset-password', { token, password })
  }
}

export const authService = new AuthService()