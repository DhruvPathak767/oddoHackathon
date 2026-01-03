import React, { useState, useEffect, useRef } from 'react'

const AnimatedCard = ({ 
  children, 
  className = '', 
  hoverEffect = 'lift',
  glowColor = 'blue',
  delay = 0 
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const currentRef = cardRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  const getHoverClasses = () => {
    switch (hoverEffect) {
      case 'lift':
        return 'hover:-translate-y-3 hover:scale-105'
      case 'glow':
        return 'hover:shadow-2xl'
      case 'rotate':
        return 'hover:rotate-1 hover:scale-105'
      case 'premium':
        return 'hover:-translate-y-4 hover:scale-[1.02] hover-glow'
      default:
        return 'hover:-translate-y-2'
    }
  }

  const getGlowClasses = () => {
    if (!isHovered) return ''
    switch (glowColor) {
      case 'blue':
        return 'shadow-blue-500/30'
      case 'cyan':
        return 'shadow-cyan-500/30'
      case 'purple':
        return 'shadow-purple-500/30'
      case 'green':
        return 'shadow-green-500/30'
      case 'yellow':
        return 'shadow-yellow-500/30'
      default:
        return 'shadow-blue-500/30'
    }
  }

  return (
    <div
      ref={cardRef}
      className={`
        glass-card-premium rounded-2xl p-6 
        transition-all duration-500 ease-out
        ${getHoverClasses()}
        ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0'}
        ${className}
      `}
      style={{ 
        animationDelay: `${delay}ms`,
        transitionDelay: `${delay}ms`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`transition-all duration-500 ${isHovered ? getGlowClasses() : ''}`}>
        {children}
      </div>
    </div>
  )
}

export default AnimatedCard