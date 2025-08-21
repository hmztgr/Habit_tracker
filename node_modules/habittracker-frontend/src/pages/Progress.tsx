import { useState, useEffect } from 'react'
import { useHabitStore } from '@/store/habitStore'
import { 
  Calendar as CalendarIcon,
  TrendingUp,
  Target,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Filter,
  Eye
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface CalendarDay {
  date: Date
  dateString: string
  isCurrentMonth: boolean
  isToday: boolean
  completions: Array<{
    habit_id: string
    habit_name: string
    points_earned: number
    streak_count: number
  }>
}

export default function Progress() {
  const {
    habits,
    userProgress,
    loading,
    loadingProgress,
    error,
    fetchHabits,
    fetchUserProgress,
    clearError
  } = useHabitStore()

  const [selectedHabit, setSelectedHabit] = useState<string>('all')
  const [viewDate, setViewDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchHabits(),
        fetchUserProgress()
      ])
    }
    loadData()
  }, [fetchHabits, fetchUserProgress])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  useEffect(() => {
    return () => clearError()
  }, [clearError])

  // Generate calendar days for the current view
  const generateCalendarDays = (): CalendarDay[] => {
    const year = viewDate.getFullYear()
    const month = viewDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    const endDate = new Date(lastDay)
    
    // Adjust to show full week
    startDate.setDate(startDate.getDate() - startDate.getDay())
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()))

    const days: CalendarDay[] = []
    const currentDate = new Date(startDate)
    
    while (currentDate <= endDate) {
      const dateString = currentDate.toISOString().split('T')[0]
      const isCurrentMonth = currentDate.getMonth() === month
      const isToday = dateString === new Date().toISOString().split('T')[0]
      
      // Get completions for this date
      const completions: any[] = []
      habits.forEach(habit => {
        const completion = habit.habit_completions?.find(
          comp => comp.completed_date === dateString
        )
        if (completion) {
          completions.push({
            habit_id: habit.id,
            habit_name: habit.name,
            points_earned: completion.points_earned,
            streak_count: completion.streak_count
          })
        }
      })

      days.push({
        date: new Date(currentDate),
        dateString,
        isCurrentMonth,
        isToday,
        completions
      })
      
      currentDate.setDate(currentDate.getDate() + 1)
    }
    
    return days
  }

  const calendarDays = generateCalendarDays()
  const activeHabits = habits.filter(h => h.is_active)
  
  // Filter habits for dropdown
  const filteredHabits = selectedHabit === 'all' ? activeHabits : 
    activeHabits.filter(h => h.id === selectedHabit)

  // Calculate statistics
  const totalCompletions = activeHabits.reduce((sum, habit) => 
    sum + (habit.habit_completions?.length || 0), 0
  )
  
  const longestStreak = activeHabits.reduce((max, habit) => {
    const maxStreakForHabit = habit.habit_completions?.length > 0 ? 
      Math.max(...habit.habit_completions.map(c => c.streak_count)) : 0
    return Math.max(max, maxStreakForHabit)
  }, 0)

  const totalPoints = userProgress?.total_points || 0

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(viewDate)
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setViewDate(newDate)
  }

  const getCompletionRate = () => {
    if (activeHabits.length === 0) return 0
    const totalPossibleCompletions = activeHabits.length * 30 // Rough estimate for the month
    return Math.round((totalCompletions / totalPossibleCompletions) * 100)
  }

  const getDayCompletionRate = (day: CalendarDay) => {
    if (!day.isCurrentMonth) return 0
    const totalHabitsForDay = activeHabits.length
    if (totalHabitsForDay === 0) return 0
    return (day.completions.length / totalHabitsForDay) * 100
  }

  const getDayColor = (completionRate: number) => {
    if (completionRate === 0) return 'bg-gray-50'
    if (completionRate <= 25) return 'bg-red-100'
    if (completionRate <= 50) return 'bg-yellow-100'
    if (completionRate <= 75) return 'bg-blue-100'
    return 'bg-green-100'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Progress</h1>
        <p className="mt-1 text-sm text-gray-500">
          View your habit progress and analytics
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-600" />
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active Habits
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {activeHabits.length}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-success-600" />
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Longest Streak
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {longestStreak} days
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-warning-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-warning-600" />
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Points
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {totalPoints.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Completion Rate
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {getCompletionRate()}%
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Habit Filter */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">View habit:</span>
          </div>
          <select
            value={selectedHabit}
            onChange={(e) => setSelectedHabit(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Habits</option>
            {activeHabits.map((habit) => (
              <option key={habit.id} value={habit.id}>
                {habit.name}
              </option>
            ))}
          </select>
        </div>

        <div className="text-sm text-gray-500">
          {selectedDate && (
            <span>Selected: {selectedDate.toLocaleDateString()}</span>
          )}
        </div>
      </div>

      {/* Calendar */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2" />
              {viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-1 text-gray-400 hover:text-gray-600"
                title="Previous month"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewDate(new Date())}
                className="px-3 py-1 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                Today
              </button>
              <button
                onClick={() => navigateMonth('next')}
                className="p-1 text-gray-400 hover:text-gray-600"
                title="Next month"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          {loadingProgress ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <>
              {/* Calendar Header */}
              <div className="grid grid-cols-7 gap-px mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="py-2 text-center text-xs font-medium text-gray-500">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
                {calendarDays.map((day, index) => {
                  const completionRate = getDayCompletionRate(day)
                  const dayColor = getDayColor(completionRate)
                  
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(day.date)}
                      className={`
                        min-h-[80px] p-2 text-left transition-colors relative
                        ${day.isCurrentMonth ? 'bg-white hover:bg-gray-50' : 'bg-gray-50'}
                        ${day.isToday ? 'ring-2 ring-primary-500' : ''}
                        ${selectedDate?.toDateString() === day.date.toDateString() ? 'bg-primary-50' : ''}
                      `}
                      title={`${day.date.toLocaleDateString()}: ${day.completions.length} completions`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-sm font-medium ${
                          day.isCurrentMonth 
                            ? day.isToday 
                              ? 'text-primary-600' 
                              : 'text-gray-900'
                            : 'text-gray-400'
                        }`}>
                          {day.date.getDate()}
                        </span>
                        {day.completions.length > 0 && (
                          <div className={`w-3 h-3 rounded-full ${dayColor} border border-gray-200`}></div>
                        )}
                      </div>
                      
                      {day.completions.length > 0 && (
                        <div className="space-y-1">
                          {day.completions.slice(0, 3).map((completion, idx) => (
                            <div
                              key={idx}
                              className="text-xs bg-success-100 text-success-700 px-1 py-0.5 rounded truncate"
                            >
                              {completion.habit_name.length > 12 
                                ? completion.habit_name.substring(0, 12) + '...' 
                                : completion.habit_name
                              }
                            </div>
                          ))}
                          {day.completions.length > 3 && (
                            <div className="text-xs text-gray-500">
                              +{day.completions.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Calendar Legend */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>Less</span>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-gray-50 border border-gray-200 rounded"></div>
                    <div className="w-3 h-3 bg-red-100 border border-gray-200 rounded"></div>
                    <div className="w-3 h-3 bg-yellow-100 border border-gray-200 rounded"></div>
                    <div className="w-3 h-3 bg-blue-100 border border-gray-200 rounded"></div>
                    <div className="w-3 h-3 bg-green-100 border border-gray-200 rounded"></div>
                  </div>
                  <span>More</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </h3>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {(() => {
              const selectedDateString = selectedDate.toISOString().split('T')[0]
              const dayCompletions = activeHabits.map(habit => {
                const completion = habit.habit_completions?.find(
                  comp => comp.completed_date === selectedDateString
                )
                return {
                  habit,
                  completion
                }
              }).filter(item => selectedHabit === 'all' || item.habit.id === selectedHabit)

              return dayCompletions.length > 0 ? (
                <div className="space-y-4">
                  {dayCompletions.map(({ habit, completion }) => (
                    <div key={habit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${
                          completion ? 'bg-success-500' : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p className="font-medium text-gray-900">{habit.name}</p>
                          <p className="text-sm text-gray-500 capitalize">{habit.category}</p>
                        </div>
                      </div>
                      
                      {completion && (
                        <div className="text-right">
                          <p className="text-sm font-medium text-success-600">
                            +{completion.points_earned} points
                          </p>
                          <p className="text-xs text-gray-500">
                            Streak: {completion.streak_count} days
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Eye className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No activity</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    No habits were completed on this date.
                  </p>
                </div>
              )
            })()}
          </div>
        </div>
      )}

      {/* Insights */}
      {userProgress?.insights && userProgress.insights.length > 0 && (
        <div className="card">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Insights</h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {userProgress.insights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}