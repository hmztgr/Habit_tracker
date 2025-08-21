import { 
  HabitCreationRequest,
  HabitCompletionRequest,
  Habit,
  HabitCompletion,
  ApiSuccess
} from '@/types/shared'
import { apiClient } from './apiClient'

export interface HabitWithCompletions extends Habit {
  habit_completions: HabitCompletion[]
}

export interface HabitProgress {
  habit: Habit
  completions: HabitCompletion[]
  statistics: {
    total_completions: number
    total_points: number
    current_streak: number
    longest_streak: number
  }
}

export interface UserProgress {
  total_points: number
  habits_summary: Array<{
    habit_id: string
    name: string
    current_streak: number
    longest_streak: number
    completion_rate: number
    total_completions: number
  }>
  daily_progress: Array<{
    date: string
    completed_habits: number
    total_habits: number
    points_earned: number
  }>
  insights: string[]
}

class HabitService {
  async getHabits(): Promise<HabitWithCompletions[]> {
    const response = await apiClient.get<ApiSuccess<HabitWithCompletions[]>>('/habits')
    return response.data.data
  }

  async getHabit(id: string): Promise<HabitWithCompletions> {
    const response = await apiClient.get<ApiSuccess<HabitWithCompletions>>(`/habits/${id}`)
    return response.data.data
  }

  async createHabit(habitData: HabitCreationRequest): Promise<Habit> {
    const response = await apiClient.post<ApiSuccess<Habit>>('/habits', habitData)
    return response.data.data
  }

  async updateHabit(id: string, habitData: Partial<HabitCreationRequest>): Promise<Habit> {
    const response = await apiClient.put<ApiSuccess<Habit>>(`/habits/${id}`, habitData)
    return response.data.data
  }

  async deleteHabit(id: string): Promise<void> {
    await apiClient.delete(`/habits/${id}`)
  }

  async completeHabit(habitId: string, completionData: HabitCompletionRequest): Promise<HabitCompletion> {
    const response = await apiClient.post<ApiSuccess<HabitCompletion>>(
      `/habits/${habitId}/complete`, 
      completionData
    )
    return response.data.data
  }

  async getHabitProgress(habitId: string, startDate?: string, endDate?: string): Promise<HabitProgress> {
    const params = new URLSearchParams()
    if (startDate) params.append('start_date', startDate)
    if (endDate) params.append('end_date', endDate)
    
    const response = await apiClient.get<ApiSuccess<HabitProgress>>(
      `/habits/${habitId}/progress${params.toString() ? '?' + params.toString() : ''}`
    )
    return response.data.data
  }

  async getUserProgress(startDate?: string, endDate?: string, habitId?: string): Promise<UserProgress> {
    const params = new URLSearchParams()
    if (startDate) params.append('start_date', startDate)
    if (endDate) params.append('end_date', endDate)
    if (habitId) params.append('habit_id', habitId)
    
    const response = await apiClient.get<ApiSuccess<UserProgress>>(
      `/users/me/progress${params.toString() ? '?' + params.toString() : ''}`
    )
    return response.data.data
  }

  async getHabitTemplates(): Promise<Array<{
    id: string
    name: string
    description: string
    category: string
    suggested_frequency: string
    difficulty_estimate: string
  }>> {
    const response = await apiClient.get<ApiSuccess<any>>('/habits/templates')
    return response.data.data
  }

  // Helper methods for the UI
  getTodayString(): string {
    return new Date().toISOString().split('T')[0]
  }

  isHabitCompletedToday(habit: HabitWithCompletions): boolean {
    const today = this.getTodayString()
    return habit.habit_completions.some(completion => 
      completion.completed_date === today
    )
  }

  getCurrentStreak(habit: HabitWithCompletions): number {
    if (habit.habit_completions.length === 0) return 0
    
    // Get the most recent completion's streak count
    const sortedCompletions = [...habit.habit_completions].sort(
      (a, b) => new Date(b.completed_date).getTime() - new Date(a.completed_date).getTime()
    )
    
    return sortedCompletions[0]?.streak_count || 0
  }

  getLongestStreak(habit: HabitWithCompletions): number {
    if (habit.habit_completions.length === 0) return 0
    
    return Math.max(...habit.habit_completions.map(completion => completion.streak_count))
  }

  getTotalPoints(habit: HabitWithCompletions): number {
    return habit.habit_completions.reduce((total, completion) => 
      total + completion.points_earned, 0
    )
  }
}

export const habitService = new HabitService()