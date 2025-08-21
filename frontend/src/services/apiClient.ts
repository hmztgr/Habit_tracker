import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { toast } from 'react-hot-toast'

// Types for the API client
interface ApiClientConfig extends AxiosRequestConfig {
  skipAuth?: boolean
  skipErrorHandling?: boolean
}

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || '/api/v1',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const skipAuth = (config as ApiClientConfig).skipAuth
        
        if (!skipAuth) {
          const token = this.getAuthToken()
          if (token) {
            config.headers.Authorization = `Bearer ${token}`
          }
        }

        return config
      },
      (error) => {
        console.error('Request error:', error)
        return Promise.reject(error)
      }
    )

    // Response interceptor for error handling and token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config
        const skipErrorHandling = originalRequest.skipErrorHandling

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const refreshed = await this.refreshToken()
            if (refreshed) {
              // Retry the original request with new token
              const token = this.getAuthToken()
              if (token) {
                originalRequest.headers.Authorization = `Bearer ${token}`
              }
              return this.client(originalRequest)
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError)
            this.handleAuthFailure()
          }
        }

        if (!skipErrorHandling) {
          this.handleError(error)
        }

        return Promise.reject(error)
      }
    )
  }

  private getAuthToken(): string | null {
    try {
      const authData = localStorage.getItem('habittracker-auth')
      if (authData) {
        const parsed = JSON.parse(authData)
        return parsed.state?.token || null
      }
    } catch (error) {
      console.error('Error getting auth token:', error)
    }
    return null
  }

  private getRefreshToken(): string | null {
    try {
      const authData = localStorage.getItem('habittracker-auth')
      if (authData) {
        const parsed = JSON.parse(authData)
        return parsed.state?.refreshToken || null
      }
    } catch (error) {
      console.error('Error getting refresh token:', error)
    }
    return null
  }

  private async refreshToken(): Promise<boolean> {
    const refreshToken = this.getRefreshToken()
    
    if (!refreshToken) {
      return false
    }

    try {
      const response = await this.client.post('/auth/refresh', {
        refresh_token: refreshToken,
      }, { skipAuth: true, skipErrorHandling: true } as ApiClientConfig)

      const { token, refresh_token } = response.data.data

      // Update tokens in localStorage
      const authData = localStorage.getItem('habittracker-auth')
      if (authData) {
        const parsed = JSON.parse(authData)
        parsed.state.token = token
        parsed.state.refreshToken = refresh_token
        localStorage.setItem('habittracker-auth', JSON.stringify(parsed))
      }

      return true
    } catch (error) {
      console.error('Token refresh failed:', error)
      return false
    }
  }

  private handleAuthFailure() {
    // Clear auth data and redirect to login
    localStorage.removeItem('habittracker-auth')
    window.location.href = '/auth/login'
  }

  private handleError(error: any) {
    const message = error.response?.data?.message || error.message || 'An error occurred'
    const status = error.response?.status

    // Don't show toast for certain status codes
    if (status === 401) {
      return // Authentication errors are handled by the auth store
    }

    // Show error toast
    toast.error(message)

    // Log error for debugging
    console.error('API Error:', {
      message,
      status,
      data: error.response?.data,
      config: error.config,
    })
  }

  // HTTP methods
  async get<T = any>(url: string, config?: ApiClientConfig): Promise<AxiosResponse<T>> {
    return this.client.get(url, config)
  }

  async post<T = any>(url: string, data?: any, config?: ApiClientConfig): Promise<AxiosResponse<T>> {
    return this.client.post(url, data, config)
  }

  async put<T = any>(url: string, data?: any, config?: ApiClientConfig): Promise<AxiosResponse<T>> {
    return this.client.put(url, data, config)
  }

  async patch<T = any>(url: string, data?: any, config?: ApiClientConfig): Promise<AxiosResponse<T>> {
    return this.client.patch(url, data, config)
  }

  async delete<T = any>(url: string, config?: ApiClientConfig): Promise<AxiosResponse<T>> {
    return this.client.delete(url, config)
  }
}

export const apiClient = new ApiClient()