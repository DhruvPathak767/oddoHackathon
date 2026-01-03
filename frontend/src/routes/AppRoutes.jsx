import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/common/LoadingSpinner'

// Auth Pages
import SignIn from '../pages/auth/SignIn'
import SignUp from '../pages/auth/SignUp'

// Dashboard Pages
import EmployeeDashboard from '../pages/dashboard/EmployeeDashboard'
import AdminDashboard from '../pages/dashboard/AdminDashboard'

// Feature Pages
import Profile from '../pages/Profile'
import Attendance from '../pages/Attendance'
import LeaveManagement from '../pages/LeaveManagement'
import Payroll from '../pages/Payroll'
import Reports from '../pages/Reports'

// Layout
import DashboardLayout from '../layouts/DashboardLayout'

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

// Public Route Component (redirect if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

const AppRoutes = () => {
  const { isAdmin } = useAuth()

  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/signin" 
        element={
          <PublicRoute>
            <SignIn />
          </PublicRoute>
        } 
      />
      <Route 
        path="/signup" 
        element={
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        } 
      />

      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              {isAdmin ? <AdminDashboard /> : <EmployeeDashboard />}
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/attendance" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Attendance />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/leave" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <LeaveManagement />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/payroll" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Payroll />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/reports" 
        element={
          <ProtectedRoute adminOnly>
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* 404 fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes