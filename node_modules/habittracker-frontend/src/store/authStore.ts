import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, AuthResponse } from '@/types/shared'
import { authService } from '@/services/authService'

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  loading: boolean
  error: string | null
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => void
  refreshAuth: () => Promise<boolean>
  initializeAuth: () => void
  clearError: () => void
  updateUser: (userData: Partial<User>) => void
}

type AuthStore = AuthState & AuthActions

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      refreshToken: null,
      loading: true,
      error: null,

      // Actions
      login: async (email: string, password: string) => {
        try {
          set({ loading: true, error: null })
          
          const response = await authService.login({ email, password })
          
          set({
            user: response.user,
            token: response.token,
            refreshToken: response.refresh_token,
            loading: false,
            error: null,
          })
        } catch (error: any) {
          set({
            loading: false,
            error: error.message || 'Login failed',
          })
          throw error
        }
      },

      register: async (userData: any) => {
        try {
          set({ loading: true, error: null })
          
          const response = await authService.register(userData)
          
          set({
            user: response.user,
            token: response.token,
            refreshToken: response.refresh_token,
            loading: false,
            error: null,
          })
        } catch (error: any) {
          set({
            loading: false,
            error: error.message || 'Registration failed',
          })
          throw error
        }
      },

      logout: () => {
        // Call logout API in background (don't await)
        authService.logout().catch(console.error)
        
        set({
          user: null,
          token: null,
          refreshToken: null,
          loading: false,
          error: null,
        })
      },

      refreshAuth: async (): Promise<boolean> => {
        try {
          const { refreshToken } = get()
          
          if (!refreshToken) {
            set({ user: null, token: null, refreshToken: null, loading: false })
            return false
          }

          const response = await authService.refreshToken(refreshToken)
          
          set({
            token: response.token,
            refreshToken: response.refresh_token,
            loading: false,
          })
          
          return true
        } catch (error) {
          console.error('Token refresh failed:', error)
          
          set({
            user: null,
            token: null,
            refreshToken: null,
            loading: false,
          })
          
          return false
        }
      },

      initializeAuth: () => {
        const { user, token, refreshToken } = get()
        
        if (user && token) {
          set({ loading: false })
        } else if (refreshToken) {
          // Try to refresh the token
          get().refreshAuth()
        } else {
          set({ loading: false })
        }
      },

      clearError: () => {
        set({ error: null })
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...userData },
          })
        }
      },
    }),
    {
      name: 'habittracker-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
      }),
    }
  )
)