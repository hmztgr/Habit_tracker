import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useHabitStore } from '@/store/habitStore'
import { Target, TrendingUp, Users, Award, Plus } from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const {
    habits,
    userProgress,
    loading,
    loadingCompletion,
    error,
    fetchHabits,
    fetchUserProgress,
    completeHabit,
    getHabitsForToday,
    getTotalActiveHabits,
    getTotalPoints,
    getCompletionRateToday,
    clearError
  } = useHabitStore()

  // Fetch data on component mount
  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchHabits(),
        fetchUserProgress()
      ])
    }
    loadData()
  }, [fetchHabits, fetchUserProgress])

  // Clear error when component unmounts
  useEffect(() => {
    return () => clearError()
  }, [clearError])

  // Show error toast
  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const todayHabits = getHabitsForToday()
  const totalActiveHabits = getTotalActiveHabits()
  const totalPoints = getTotalPoints()
  const completionRate = getCompletionRateToday()
  
  // Calculate longest current streak across all habits
  const longestCurrentStreak = todayHabits.reduce((max, habit) => 
    Math.max(max, habit.currentStreak), 0
  )

  const stats = [
    {
      name: 'Active Habits',
      value: totalActiveHabits.toString(),
      icon: Target,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      name: 'Current Streak',
      value: `${longestCurrentStreak} days`,
      icon: TrendingUp,
      color: 'text-success-600',
      bgColor: 'bg-success-100',
    },
    {
      name: 'Habit Buddies',
      value: '0', // TODO: Implement in Phase 3
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Total Points',
      value: totalPoints.toLocaleString(),
      icon: Award,
      color: 'text-warning-600',
      bgColor: 'bg-warning-100',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track your daily habits and see your progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="text-lg font-semibold text-gray-900">
                    {stat.value}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Today's Habits */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Today's Habits</h3>
          <p className="mt-1 text-sm text-gray-500">
            Complete your daily habits to maintain your streaks
          </p>
        </div>
        
        <div className="p-6">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : todayHabits.length === 0 ? (
            <div className="text-center py-8">
              <Target className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No habits yet</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating your first habit.</p>
              <div className="mt-6">
                <button
                  type="button"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  onClick={() => navigate('/habits')}
                >
                  <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  New Habit
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {todayHabits.map((habit) => (
                  <div key={habit.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={async () => {
                          if (!habit.isCompleted && !loadingCompletion) {
                            try {
                              await completeHabit(habit.id)
                              toast.success(`${habit.name} completed!`)
                            } catch (error) {
                              // Error is already handled by the store
                            }
                          }
                        }}
                        disabled={habit.isCompleted || loadingCompletion}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          habit.isCompleted
                            ? 'bg-success-500 border-success-500 cursor-default'
                            : loadingCompletion 
                            ? 'border-gray-300 cursor-not-allowed opacity-50'
                            : 'border-gray-300 hover:border-primary-500 cursor-pointer'
                        }`}
                      >
                        {habit.isCompleted && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                        {loadingCompletion && (
                          <div className="w-3 h-3 border-2 border-gray-300 border-t-primary-600 rounded-full animate-spin"></div>
                        )}
                      </button>
                      
                      <div>
                        <p className={`text-sm font-medium ${
                          habit.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'
                        }`}>
                          {habit.name}
                        </p>
                        {habit.description && (
                          <p className="text-xs text-gray-500">{habit.description}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-gray-500 capitalize">
                        {habit.category}
                      </span>
                      <span className="habit-streak">
                        {habit.currentStreak} day streak
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  {todayHabits.filter(h => h.isCompleted).length} of {todayHabits.length} habits completed today
                </p>
                <div className="mt-2 progress-bar h-2">
                  <div 
                    className="progress-fill transition-all duration-300 ease-in-out" 
                    style={{ width: `${completionRate}%` }} 
                  />
                </div>
                <p className="text-xs text-gray-400 text-center mt-1">
                  {completionRate}% complete
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button 
              className="btn-primary w-full"
              onClick={() => navigate('/habits')}
            >
              Add New Habit
            </button>
            <button 
              className="btn-outline w-full"
              onClick={() => navigate('/progress')}
            >
              View Progress
            </button>
          </div>
        </div>
        
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3 text-sm text-gray-600">
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ) : todayHabits.length > 0 ? (
              <>
                {todayHabits.filter(h => h.isCompleted).map((habit, index) => (
                  <p key={`completed-${habit.id}`}>• Completed "{habit.name}" habit</p>
                ))}
                {todayHabits.some(h => h.currentStreak >= 7) && (
                  <p>• Maintaining streaks of 7+ days!</p>
                )}
                {totalPoints > 0 && (
                  <p>• Earned {totalPoints} total points</p>
                )}
                {todayHabits.filter(h => h.isCompleted).length === 0 && (
                  <p className="text-gray-400 italic">Complete a habit to see recent activity</p>
                )}
              </>
            ) : (
              <p className="text-gray-400 italic">Create your first habit to track activity</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}