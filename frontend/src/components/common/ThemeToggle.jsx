import React, { useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme, isDark } = useTheme()
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    toggleTheme()
    setTimeout(() => setIsAnimating(false), 500)
  }

  return (
    <button
      onClick={handleToggle}
      className={`
        relative p-3 rounded-2xl transition-all duration-500 
        ${isDark 
          ? 'bg-gradient-to-r from-slate-800/50 to-slate-700/50 hover:from-slate-700/60 hover:to-slate-600/60 border-slate-600/30 hover:border-slate-500/50' 
          : 'bg-gradient-to-r from-white/80 to-gray-50/80 hover:from-white hover:to-gray-100 border-gray-200/50 hover:border-gray-300/50'
        }
        border backdrop-blur-sm hover:backdrop-blur-md
        shadow-lg hover:shadow-xl hover:shadow-2xl
        transform hover:scale-110 active:scale-95
        ${isAnimating ? 'animate-bounce-in' : ''}
        ${className}
      `}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-6 h-6 overflow-hidden">
        <Sun 
          className={`absolute inset-0 w-6 h-6 text-yellow-500 transition-all duration-700 ease-in-out ${
            isDark 
              ? 'opacity-0 rotate-180 scale-0 translate-y-full' 
              : 'opacity-100 rotate-0 scale-100 translate-y-0'
          }`} 
        />
        <Moon 
          className={`absolute inset-0 w-6 h-6 text-blue-400 transition-all duration-700 ease-in-out ${
            isDark 
              ? 'opacity-100 rotate-0 scale-100 translate-y-0' 
              : 'opacity-0 -rotate-180 scale-0 -translate-y-full'
          }`} 
        />
      </div>
      
      {/* Animated glow effect */}
      <div className={`
        absolute inset-0 rounded-2xl transition-all duration-700 pointer-events-none
        ${isDark 
          ? 'shadow-blue-400/30 hover:shadow-blue-400/50 animate-pulse-glow' 
          : 'shadow-yellow-400/30 hover:shadow-yellow-400/50 animate-pulse-glow'
        }
      `} />
      
      {/* Ripple effect on click */}
      {isAnimating && (
        <div className={`
          absolute inset-0 rounded-2xl animate-ping
          ${isDark ? 'bg-blue-400/20' : 'bg-yellow-400/20'}
        `} />
      )}
    </button>
  )
}

export default ThemeToggle