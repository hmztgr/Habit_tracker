import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { 
  habitService, 
  type HabitWithCompletions, 
  type UserProgress 
} from '@/services/habitService'
import {
  type Habit,
  type HabitCreationRequest,
  type HabitCompletionRequest
} from '@/types/shared'

interface HabitState {
  // Data
  habits: HabitWithCompletions[]
  userProgress: UserProgress | null
  
  // Loading states
  loading: boolean
  loadingProgress: boolean
  loadingCompletion: boolean
  
  // Error states
  error: string | null
  
  // Actions
  fetchHabits: () => Promise<void>
  fetchUserProgress: (startDate?: string, endDate?: string) => Promise<void>
  createHabit: (habitData: HabitCreationRequest) => Promise<void>
  updateHabit: (id: string, habitData: Partial<HabitCreationRequest>) => Promise<void>
  deleteHabit: (id: string) => Promise<void>
  completeHabit: (habitId: string, notes?: string) => Promise<void>
  
  // Computed getters
  getHabitsForToday: () => Array<HabitWithCompletions & { 
    isCompleted: boolean
    currentStreak: number
    longestStreak: number
  }>
  getTotalActiveHabits: () => number
  getTotalPoints: () => number
  getCompletionRateToday: () => number
  
  // Utility actions
  clearError: () => void
  reset: () => void
}

const initialState = {
  habits: [],
  userProgress: null,
  loading: false,
  loadingProgress: false,
  loadingCompletion: false,
  error: null,
}

export const useHabitStore = create<HabitState>()(
  devtools(
    (set, get) => ({
      ...initialState,

      fetchHabits: async () => {
        set({ loading: true, error: null })
        try {
          const habits = await habitService.getHabits()
          set({ habits, loading: false })
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to fetch habits',
            loading: false 
          })
        }
      },

      fetchUserProgress: async (startDate?: string, endDate?: string) => {
        set({ loadingProgress: true, error: null })
        try {
          const userProgress = await habitService.getUserProgress(startDate, endDate)
          set({ userProgress, loadingProgress: false })
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to fetch progress',
            loadingProgress: false 
          })
        }
      },

      createHabit: async (habitData: HabitCreationRequest) => {
        set({ loading: true, error: null })
        try {
          await habitService.createHabit(habitData)
          // Refresh habits list
          await get().fetchHabits()
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to create habit',
            loading: false 
          })
          throw error
        }
      },

      updateHabit: async (id: string, habitData: Partial<HabitCreationRequest>) => {
        set({ loading: true, error: null })
        try {
          await habitService.updateHabit(id, habitData)
          // Refresh habits list
          await get().fetchHabits()
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to update habit',
            loading: false 
          })
          throw error
        }
      },

      deleteHabit: async (id: string) => {
        set({ loading: true, error: null })
        try {
          await habitService.deleteHabit(id)
          // Remove from local state
          const habits = get().habits.filter(habit => habit.id !== id)
          set({ habits, loading: false })
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to delete habit',
            loading: false 
          })
          throw error
        }
      },

      completeHabit: async (habitId: string, notes?: string) => {
        set({ loadingCompletion: true, error: null })
        try {
          const today = habitService.getTodayString()
          await habitService.completeHabit(habitId, {
            habit_id: habitId,
            completed_date: today,
            notes: notes || undefined
          })
          
          // Refresh habits and progress to get updated data
          await Promise.all([
            get().fetchHabits(),
            get().fetchUserProgress()
          ])
          
          // Reset loading state after successful completion
          set({ loadingCompletion: false })
        } catch (error: any) {
          set({ 
            error: error.response?.data?.message || 'Failed to complete habit',
            loadingCompletion: false 
          })
          throw error
        }
      },

      // Computed getters
      getHabitsForToday: () => {
        const habits = get().habits
        return habits
          .filter(habit => habit.is_active)
          .map(habit => ({
            ...habit,
            isCompleted: habitService.isHabitCompletedToday(habit),
            currentStreak: habitService.getCurrentStreak(habit),
            longestStreak: habitService.getLongestStreak(habit)
          }))
      },

      getTotalActiveHabits: () => {
        return get().habits.filter(habit => habit.is_active).length
      },

      getTotalPoints: () => {
        const userProgress = get().userProgress
        return userProgress?.total_points || 0
      },

      getCompletionRateToday: () => {
        const todayHabits = get().getHabitsForToday()
        if (todayHabits.length === 0) return 0
        
        const completedCount = todayHabits.filter(habit => habit.isCompleted).length
        return Math.round((completedCount / todayHabits.length) * 100)
      },

      // Utility actions
      clearError: () => set({ error: null }),
      
      reset: () => set(initialState),
    }),
    {
      name: 'habit-store',
    }
  )
)