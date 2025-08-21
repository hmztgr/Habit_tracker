import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { UserRegistrationSchema, type UserRegistrationRequest } from '@/types/shared'
import { useAuthStore } from '@/store/authStore'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const { register: registerUser, loading, error, clearError } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserRegistrationRequest>({
    resolver: zodResolver(UserRegistrationSchema),
  })

  const onSubmit = async (data: UserRegistrationRequest) => {
    try {
      clearError()
      await registerUser(data)
      toast.success('Welcome to HabitTracker!')
      navigate('/')
    } catch (error: any) {
      // Error is handled by the store and displayed there
      console.error('Registration failed:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{' '}
          <Link
            to="/auth/login"
            className="font-medium text-primary-600 hover:text-primary-500"
          >
            sign in to your existing account
          </Link>
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Display Name */}
        <div>
          <label htmlFor="display_name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <div className="mt-1">
            <input
              {...register('display_name')}
              type="text"
              autoComplete="name"
              className={`input ${errors.display_name ? 'input-error' : ''}`}
              placeholder="Enter your full name"
            />
            {errors.display_name && (
              <p className="mt-2 text-sm text-error-600">{errors.display_name.message}</p>
            )}
          </div>
        </div>

        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">
            Username
          </label>
          <div className="mt-1">
            <input
              {...register('username')}
              type="text"
              autoComplete="username"
              className={`input ${errors.username ? 'input-error' : ''}`}
              placeholder="Choose a username"
            />
            {errors.username && (
              <p className="mt-2 text-sm text-error-600">{errors.username.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email address
          </label>
          <div className="mt-1">
            <input
              {...register('email')}
              type="email"
              autoComplete="email"
              className={`input ${errors.email ? 'input-error' : ''}`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="mt-2 text-sm text-error-600">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="mt-1 relative">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              className={`input pr-10 ${errors.password ? 'input-error' : ''}`}
              placeholder="Create a password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-2 text-sm text-error-600">{errors.password.message}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Password must be at least 8 characters long
          </p>
        </div>

        {/* Optional Fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
              Country (optional)
            </label>
            <div className="mt-1">
              <input
                {...register('country')}
                type="text"
                className="input"
                placeholder="United States"
              />
            </div>
          </div>
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700">
              City (optional)
            </label>
            <div className="mt-1">
              <input
                {...register('city')}
                type="text"
                className="input"
                placeholder="San Francisco"
              />
            </div>
          </div>
        </div>

        {/* Bio */}
        <div>
          <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
            Bio (optional)
          </label>
          <div className="mt-1">
            <textarea
              {...register('bio')}
              rows={3}
              className="input"
              placeholder="Tell us a bit about yourself and your habit goals..."
            />
            {errors.bio && (
              <p className="mt-2 text-sm text-error-600">{errors.bio.message}</p>
            )}
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-error-50 border border-error-200 rounded-md p-4">
            <p className="text-sm text-error-600">{error}</p>
          </div>
        )}

        {/* Submit button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="btn-primary w-full flex justify-center items-center"
          >
            {isSubmitting || loading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Creating account...
              </>
            ) : (
              <>
                <UserPlus className="mr-2 h-4 w-4" />
                Create account
              </>
            )}
          </button>
        </div>

        {/* Terms */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            By creating an account, you agree to our{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Privacy Policy
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}