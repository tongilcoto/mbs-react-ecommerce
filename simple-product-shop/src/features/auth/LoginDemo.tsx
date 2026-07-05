import { useState } from 'react'
import * as Sentry from '@sentry/react'
import { PasswordInput } from './components/PasswordInput'
import { validatePassword } from '@/shared/utils/validatePassword'

const DEMO_EMAIL = 'demo@example.com'
const MAX_ATTEMPTS = 3
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LoginStatus = 'idle' | 'success' | 'error' | 'locked'

export function LoginDemo() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<LoginStatus>('idle')
  const [failedAttempts, setFailedAttempts] = useState(0)

  const isEmailValid = EMAIL_REGEX.test(email)
  const isPasswordValid = validatePassword(password).isValid
  const isFormValid = isEmailValid && isPasswordValid
  const isLocked = status === 'locked'
  const isDisabled = isLocked || status === 'success'

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (isLocked) return

    if (email === DEMO_EMAIL && isPasswordValid) {
      setStatus('success')
      Sentry.setUser({ email, id: 'demo-user-123' })
      return
    }

    const nextFailedAttempts = failedAttempts + 1
    setFailedAttempts(nextFailedAttempts)
    setStatus(nextFailedAttempts >= MAX_ATTEMPTS ? 'locked' : 'error')
  }

  function handleLogout() {
    Sentry.setUser(null)
    setStatus('idle')
    setEmail('')
    setPassword('')
    setFailedAttempts(0)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-sm space-y-4 rounded-lg border border-gray-200 p-6"
    >
      <div>
        <label htmlFor="login-email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          aria-label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isDisabled}
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
      </div>

      <div>
        {/* span en vez de label: PasswordInput ya expone su propio
            aria-label="Password" en el <input> interno */}
        <span className="mb-1 block text-sm font-medium">Password</span>
        <PasswordInput
          value={password}
          onChange={setPassword}
          showRequirements={status === 'idle' || status === 'error'}
          disabled={isDisabled}
        />
      </div>

      <button
        type="submit"
        disabled={!isFormValid || isDisabled}
        className="w-full rounded bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Log In
      </button>

      {status === 'success' && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-green-600">
            Login successful!
          </p>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded border border-gray-300 px-4 py-2 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            Log out
          </button>
        </div>
      )}

      {status === 'error' && (
        <p className="text-sm font-medium text-red-600">
          Invalid email or password. {MAX_ATTEMPTS - failedAttempts} attempts
          remaining.
        </p>
      )}

      {status === 'locked' && (
        <p className="text-sm font-medium text-red-600">
          Too many failed attempts. Please try again later.
        </p>
      )}
    </form>
  )
}
