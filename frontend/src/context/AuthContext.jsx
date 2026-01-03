import React, { createContext, useContext, useState, useEffect } from 'react'
import * as authService from '../services/authService'
import * as employeeService from '../services/employeeService'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user data and token on app load
    const initAuth = async () => {
      const storedUser = localStorage.getItem('dayflow_user')
      const token = localStorage.getItem('dayflow_token')
      
      if (storedUser && token) {
        try {
          // Verify token by fetching user profile
          const userData = JSON.parse(storedUser)
          setUser(userData)
        } catch (error) {
          console.error('Auth initialization error:', error)
          // Clear invalid data
          localStorage.removeItem('dayflow_user')
          localStorage.removeItem('dayflow_token')
        }
      }
      setLoading(false)
    }
    
    initAuth()
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    
    try {
      const response = await authService.login(email, password)
      
      if (response.success && response.token) {
        // Store token
        localStorage.setItem('dayflow_token', response.token)
        
        // Store user data
        const userData = {
          id: response.user.id,
          employeeId: response.user.employeeId,
          email: response.user.email,
          role: response.user.role
        }
        
        setUser(userData)
        localStorage.setItem('dayflow_user', JSON.stringify(userData))
        
        setLoading(false)
        return userData
      } else {
        throw new Error(response.message || 'Login failed')
      }
    } catch (error) {
      setLoading(false)
      const errorMessage = error.response?.data?.message || error.message || 'Login failed'
      throw new Error(errorMessage)
    }
  }

  const signup = async (userData) => {
    setLoading(true)
    
    try {
      const response = await authService.register(userData)
      
      setLoading(false)
      
      if (response.success) {
        return response
      } else {
        throw new Error(response.message || 'Registration failed')
      }
    } catch (error) {
      setLoading(false)
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed'
      throw new Error(errorMessage)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('dayflow_user')
    localStorage.removeItem('dayflow_token')
  }

  const updateProfile = async (updatedData) => {
    try {
      const response = await employeeService.updateMyProfile(updatedData)
      
      if (response.success) {
        // Fetch updated user data
        const profileResponse = await employeeService.getMyProfile()
        
        if (profileResponse.success && profileResponse.data) {
          const updatedUser = {
            ...user,
            ...profileResponse.data
          }
          setUser(updatedUser)
          localStorage.setItem('dayflow_user', JSON.stringify(updatedUser))
          return updatedUser
        }
      }
    } catch (error) {
      console.error('Profile update error:', error)
      throw error
    }
  }

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN' || user?.role === 'HR',
    isEmployee: user?.role === 'EMPLOYEE',
    token: localStorage.getItem('dayflow_token')
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
