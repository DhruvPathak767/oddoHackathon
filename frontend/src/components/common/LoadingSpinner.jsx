import React from 'react'

const LoadingSpinner = ({ size = 'default', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    default: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pattern transition-colors duration-500">
      <div className="glass-card-premium rounded-2xl p-8 flex flex-col items-center space-y-4 animate-zoom-in hover-glow">
        <div className="relative">
          <div className={`${sizeClasses[size]} spinner`} style={{
            border: '3px solid rgba(59, 130, 246, 0.1)',
            borderTopColor: 'var(--text-accent)',
          }}></div>
          <div className={`absolute inset-0 ${sizeClasses[size]} animate-ping`} style={{
            opacity: 0.3,
            animationDuration: '2s'
          }}>
            <div className="w-full h-full border-2 border-transparent border-t-cyan-400 rounded-full"></div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <p className="text-secondary font-medium animate-pulse">{text}</p>
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-accent rounded-full animate-bounce-gentle"></div>
            <div className="w-1 h-1 bg-accent rounded-full animate-bounce-gentle" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-1 bg-accent rounded-full animate-bounce-gentle" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingSpinner