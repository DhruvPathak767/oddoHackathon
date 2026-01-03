import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark') // Default to dark theme

  useEffect(() => {
    // Check for stored theme preference or default to dark
    const storedTheme = localStorage.getItem('dayflow_theme')
    if (storedTheme) {
      setTheme(storedTheme)
    } else {
      // Default to dark theme for premium feel
      setTheme('dark')
    }
  }, [])

  useEffect(() => {
    // Apply theme to document with smooth transition
    const root = document.documentElement
    const body = document.body
    
    // Add transition class for smooth theme switch
    body.style.transition = 'background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), color 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
    
    if (theme === 'light') {
      root.classList.add('light')
      root.classList.remove('dark')
      body.classList.add('light')
      body.classList.remove('dark')
    } else {
      root.classList.remove('light')
      root.classList.add('dark')
      body.classList.remove('light')
      body.classList.add('dark')
    }
    
    // Store theme preference
    localStorage.setItem('dayflow_theme', theme)
    
    // Remove transition class after animation completes
    setTimeout(() => {
      body.style.transition = ''
    }, 500)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark')
  }

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light'
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}