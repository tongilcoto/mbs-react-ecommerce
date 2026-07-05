import { useState } from 'react'
import {
  validatePassword,
  type PasswordStrength,
} from '@/shared/utils/validatePassword'

interface Requirement {
  label: string
  errorMessage: string
}

const REQUIREMENTS: Requirement[] = [
  {
    label: 'At least 12 characters',
    errorMessage: 'Password must be at least 12 characters long',
  },
  {
    label: 'One uppercase letter',
    errorMessage: 'Password must contain at least one uppercase letter',
  },
  {
    label: 'One lowercase letter',
    errorMessage: 'Password must contain at least one lowercase letter',
  },
  {
    label: 'One number',
    errorMessage: 'Password must contain at least one number',
  },
  {
    label: 'One special character',
    errorMessage: 'Password must contain at least one special character',
  },
]

const STRENGTH_BAR_COLOR: Record<PasswordStrength, string> = {
  weak: 'w-1/3 bg-red-500',
  medium: 'w-2/3 bg-yellow-500',
  strong: 'w-full bg-green-500',
}

const STRENGTH_LABEL: Record<PasswordStrength, string> = {
  weak: 'Weak',
  medium: 'Medium',
  strong: 'Strong',
}

interface PasswordInputProps {
  value: string
  onChange: (value: string) => void
  showRequirements: boolean
  disabled?: boolean
}

export function PasswordInput({
  value,
  onChange,
  showRequirements,
  disabled = false,
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false)
  const { errors, strength } = validatePassword(value)

  return (
    <div>
      <div className="flex items-center gap-2">
        <input
          type={isVisible ? 'text' : 'password'}
          aria-label="Password"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="button"
          aria-label={isVisible ? 'Hide' : 'Show'}
          onClick={() => setIsVisible((current) => !current)}
          disabled={disabled}
          className="rounded border border-gray-300 px-2 py-2"
        >
          {isVisible ? '🙈' : '👁️'}
        </button>
      </div>

      <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
        <div
          className={`h-1.5 rounded-full transition-all ${STRENGTH_BAR_COLOR[strength]}`}
        />
      </div>
      <p data-testid="password-strength" className="mt-1 text-sm">
        {STRENGTH_LABEL[strength]}
      </p>

      {showRequirements && (
        <ul className="mt-2 space-y-1 text-sm">
          {REQUIREMENTS.map((requirement) => {
            const isMet = !errors.includes(requirement.errorMessage)
            return (
              <li
                key={requirement.label}
                className={isMet ? 'text-green-600' : 'text-red-600'}
              >
                <span aria-hidden="true">{isMet ? '✓' : '✗'}</span>{' '}
                <span>{requirement.label}</span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
