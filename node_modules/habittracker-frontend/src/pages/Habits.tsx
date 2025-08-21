import { useState, useEffect } from 'react'
import { useHabitStore } from '@/store/habitStore'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Target, 
  Calendar,
  TrendingUp,
  Clock,
  Filter
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface HabitFormData {
  name: string
  description: string
  category: 'fitness' | 'wellness' | 'productivity' | 'learning' | 'social' | 'other'
  frequency_type: 'daily' | 'weekly' | 'custom'
  frequency_value: number
  frequency_unit?: 'days' | 'weeks'
  is_public: boolean
  reminder_time?: string
}

const CATEGORIES = [
  { value: 'fitness', label: 'Fitness', color: 'bg-red-100 text-red-800' },
  { value: 'wellness', label: 'Wellness', color: 'bg-green-100 text-green-800' },
  { value: 'productivity', label: 'Productivity', color: 'bg-blue-100 text-blue-800' },
  { value: 'learning', label: 'Learning', color: 'bg-purple-100 text-purple-800' },
  { value: 'social', label: 'Social', color: 'bg-pink-100 text-pink-800' },
  { value: 'other', label: 'Other', color: 'bg-gray-100 text-gray-800' },
] as const

export default function Habits() {
  const {
    habits,
    loading,
    error,
    fetchHabits,
    createHabit,
    updateHabit,
    deleteHabit,
    clearError
  } = useHabitStore()

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingHabit, setEditingHabit] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [formData, setFormData] = useState<HabitFormData>({
    name: '',
    description: '',
    category: 'wellness',
    frequency_type: 'daily',
    frequency_value: 1,
    frequency_unit: 'days',
    is_public: false,
    reminder_time: ''
  })

  useEffect(() => {
    fetchHabits()
  }, [fetchHabits])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  useEffect(() => {
    return () => clearError()
  }, [clearError])

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'wellness',
      frequency_type: 'daily',
      frequency_value: 1,
      frequency_unit: 'days',
      is_public: false,
      reminder_time: ''
    })
    setShowCreateForm(false)
    setEditingHabit(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim()) {
      toast.error('Habit name is required')
      return
    }

    try {
      if (editingHabit) {
        await updateHabit(editingHabit, formData)
        toast.success('Habit updated successfully!')
      } else {
        await createHabit(formData)
        toast.success('Habit created successfully!')
      }
      resetForm()
    } catch (error) {
      // Error is handled by the store
    }
  }

  const handleEdit = (habit: any) => {
    setFormData({
      name: habit.name,
      description: habit.description || '',
      category: habit.category,
      frequency_type: habit.frequency_type,
      frequency_value: habit.frequency_value || 1,
      frequency_unit: habit.frequency_unit || 'days',
      is_public: habit.is_public,
      reminder_time: habit.reminder_time || ''
    })
    setEditingHabit(habit.id)
    setShowCreateForm(true)
  }

  const handleDelete = async (habitId: string, habitName: string) => {
    if (window.confirm(`Are you sure you want to delete "${habitName}"? This cannot be undone.`)) {
      try {
        await deleteHabit(habitId)
        toast.success('Habit deleted successfully')
      } catch (error) {
        // Error is handled by the store
      }
    }
  }

  const filteredHabits = habits.filter(habit => {
    if (selectedCategory === 'all') return habit.is_active
    return habit.is_active && habit.category === selectedCategory
  })

  const getCategoryStyle = (category: string) => {
    const categoryConfig = CATEGORIES.find(cat => cat.value === category)
    return categoryConfig?.color || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Habits</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track your daily habits
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          Add Habit
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">Category:</span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              selectedCategory === 'all'
                ? 'bg-primary-100 text-primary-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({habits.filter(h => h.is_active).length})
          </button>
          {CATEGORIES.map((category) => {
            const count = habits.filter(h => h.is_active && h.category === category.value).length
            return (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  selectedCategory === category.value
                    ? category.color
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : filteredHabits.length === 0 ? (
          <div className="text-center py-12">
            <Target className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              {selectedCategory === 'all' ? 'No habits yet' : `No ${selectedCategory} habits yet`}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating your first habit.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <Plus className="-ml-1 mr-2 h-5 w-5" />
                Add Habit
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHabits.map((habit) => (
              <div key={habit.id} className="card p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {habit.name}
                    </h3>
                    {habit.description && (
                      <p className="text-sm text-gray-500 mb-3">
                        {habit.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryStyle(habit.category)}`}>
                        {CATEGORIES.find(cat => cat.value === habit.category)?.label || habit.category}
                      </span>
                      <span className="text-xs text-gray-500 capitalize">
                        {habit.frequency_type}
                        {habit.frequency_type === 'custom' && 
                          ` (${habit.frequency_value} ${habit.frequency_unit})`
                        }
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(habit)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                      title="Edit habit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(habit.id, habit.name)}
                      className="p-1 text-gray-400 hover:text-red-600"
                      title="Delete habit"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-success-500" />
                      <span className="text-gray-600">Current Streak:</span>
                    </div>
                    <span className="font-medium">
                      {habit.habit_completions?.length > 0 ? 
                        Math.max(...habit.habit_completions.map(c => c.streak_count)) : 0
                      } days
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-primary-500" />
                      <span className="text-gray-600">Total Completions:</span>
                    </div>
                    <span className="font-medium">
                      {habit.habit_completions?.length || 0}
                    </span>
                  </div>
                  
                  {habit.reminder_time && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-warning-500" />
                        <span className="text-gray-600">Reminder:</span>
                      </div>
                      <span className="font-medium">{habit.reminder_time}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Form Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {editingHabit ? 'Edit Habit' : 'Create New Habit'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Habit Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="e.g., Drink 8 glasses of water"
                    maxLength={200}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Optional description..."
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    required
                  >
                    {CATEGORIES.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Frequency *
                  </label>
                  <select
                    value={formData.frequency_type}
                    onChange={(e) => setFormData({...formData, frequency_type: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    required
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                {formData.frequency_type === 'custom' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Every
                      </label>
                      <input
                        type="number"
                        value={formData.frequency_value}
                        onChange={(e) => setFormData({...formData, frequency_value: parseInt(e.target.value)})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        min="1"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Unit
                      </label>
                      <select
                        value={formData.frequency_unit}
                        onChange={(e) => setFormData({...formData, frequency_unit: e.target.value as any})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        required
                      >
                        <option value="days">Days</option>
                        <option value="weeks">Weeks</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label 
                    htmlFor="reminder-time"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Reminder Time
                  </label>
                  <input
                    id="reminder-time"
                    type="time"
                    value={formData.reminder_time}
                    onChange={(e) => setFormData({...formData, reminder_time: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                               focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                               appearance-none cursor-pointer
                               [&::-webkit-calendar-picker-indicator]:cursor-pointer
                               [&::-webkit-calendar-picker-indicator]:opacity-100
                               [&::-webkit-inner-spin-button]:appearance-none
                               [&::-webkit-outer-spin-button]:appearance-none"
                    style={{
                      colorScheme: 'light'
                    }}
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_public"
                    checked={formData.is_public}
                    onChange={(e) => setFormData({...formData, is_public: e.target.checked})}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_public" className="ml-2 block text-sm text-gray-900">
                    Make this habit public (visible to habit buddies)
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : (editingHabit ? 'Update Habit' : 'Create Habit')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}