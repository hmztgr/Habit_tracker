import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function ForgotPassword() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/auth/login"
          className="flex items-center text-sm font-medium text-primary-600 hover:text-primary-500"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to sign in
        </Link>
      </div>

      <div>
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Forgot your password?
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Enter your email and we'll send you a reset link
        </p>
      </div>

      <div className="text-center py-12">
        <p className="text-gray-500">Password reset form coming soon...</p>
      </div>
    </div>
  )
}