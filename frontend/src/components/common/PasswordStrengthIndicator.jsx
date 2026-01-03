import React from 'react'
import { Check, X } from 'lucide-react'

const PasswordStrengthIndicator = ({ password }) => {
  const requirements = [
    { label: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
    { label: 'Contains uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
    { label: 'Contains lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
    { label: 'Contains number', test: (pwd) => /\d/.test(pwd) },
    { label: 'Contains special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) }
  ]

  const passedRequirements = requirements.filter(req => req.test(password))
  const strength = passedRequirements.length

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-red-500'
    if (strength <= 3) return 'bg-yellow-500'
    if (strength <= 4) return 'bg-blue-500'
    return 'bg-green-500'
  }

  const getStrengthText = () => {
    if (strength <= 2) return 'Weak'
    if (strength <= 3) return 'Fair'
    if (strength <= 4) return 'Good'
    return 'Strong'
  }

  if (!password) return null

  return (
    <div className="mt-3 space-y-3">
      {/* Strength bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">Password strength</span>
          <span className={`text-xs font-medium ${
            strength <= 2 ? 'text-red-600 dark:text-red-400' :
            strength <= 3 ? 'text-yellow-600 dark:text-yellow-400' :
            strength <= 4 ? 'text-blue-600 dark:text-blue-400' :
            'text-green-600 dark:text-green-400'
          }`}>
            {getStrengthText()}
          </span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${(strength / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Requirements checklist */}
      <div className="space-y-1">
        {requirements.map((requirement, index) => {
          const passed = requirement.test(password)
          return (
            <div key={index} className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                passed 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
              }`}>
                {passed ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <X className="w-3 h-3" />
                )}
              </div>
              <span className={`text-xs ${
                passed 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-muted'
              }`}>
                {requirement.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default PasswordStrengthIndicator