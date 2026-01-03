import React from 'react'

const GlowingAvatar = ({ 
  src, 
  alt, 
  size = 'md', 
  glowColor = 'blue',
  animated = true,
  className = '' 
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8'
      case 'md':
        return 'w-12 h-12'
      case 'lg':
        return 'w-16 h-16'
      case 'xl':
        return 'w-24 h-24'
      default:
        return 'w-12 h-12'
    }
  }

  const getGlowClasses = () => {
    switch (glowColor) {
      case 'blue':
        return 'ring-blue-500/50 shadow-blue-500/30'
      case 'cyan':
        return 'ring-cyan-500/50 shadow-cyan-500/30'
      case 'purple':
        return 'ring-purple-500/50 shadow-purple-500/30'
      case 'green':
        return 'ring-green-500/50 shadow-green-500/30'
      default:
        return 'ring-blue-500/50 shadow-blue-500/30'
    }
  }

  return (
    <div className={`relative ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`
          ${getSizeClasses()}
          rounded-2xl object-cover
          ring-2 ${getGlowClasses()}
          shadow-lg shadow-2xl
          transition-all duration-300
          ${animated ? 'hover:scale-110 hover:shadow-2xl animate-pulse-glow' : ''}
        `}
      />
      
      {animated && (
        <div className={`
          absolute inset-0 ${getSizeClasses()} rounded-2xl
          bg-gradient-to-r from-transparent via-white/10 to-transparent
          animate-shimmer
        `} />
      )}
    </div>
  )
}

export default GlowingAvatar