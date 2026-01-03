import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { 
  User, Clock, Calendar, DollarSign, Bell, CheckCircle, AlertCircle,
  TrendingUp, Activity, Zap, Star, Award, Target, Loader
} from 'lucide-react'
import AnimatedCard from '../../components/animated/AnimatedCard'
import AnimatedCounter from '../../components/animated/AnimatedCounter'
import RippleButton from '../../components/animated/RippleButton'
import GlowingAvatar from '../../components/animated/GlowingAvatar'
import * as attendanceService from '../../services/attendanceService'
import * as leaveService from '../../services/leaveService'
import * as payrollService from '../../services/payrollService'

const EmployeeDashboard = () => {
  const { user } = useAuth()
  const { isDark } = useTheme()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [loading, setLoading] = useState(true)
  const [dashboardData, setDashboardData] = useState({
    attendance: [],
    leaves: [],
    payroll: [],
    stats: {
      hoursThisWeek: 0,
      leaveBalance: 0,
      attendanceRate: 0,
      pendingLeaves: 0
    }
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Fetch all data in parallel
      const [attendanceRes, leavesRes, payrollRes] = await Promise.all([
        attendanceService.getMyAttendance(),
        leaveService.getMyLeaves(),
        payrollService.getMyPayroll()
      ])

      const attendance = attendanceRes.success ? attendanceRes.data || [] : []
      const leaves = leavesRes.success ? leavesRes.data || [] : []
      const payroll = payrollRes.success ? payrollRes.data || [] : []

      // Calculate stats
      const stats = calculateStats(attendance, leaves)

      setDashboardData({
        attendance,
        leaves,
        payroll,
        stats
      })
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (attendance, leaves) => {
    // Calculate hours this week
    const now = new Date()
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
    const weekAttendance = attendance.filter(a => new Date(a.date) >= weekStart)
    
    let hoursThisWeek = 0
    weekAttendance.forEach(a => {
      if (a.check_in_time && a.check_out_time) {
        const start = new Date(`2000-01-01 ${a.check_in_time}`)
        const end = new Date(`2000-01-01 ${a.check_out_time}`)
        hoursThisWeek += (end - start) / (1000 * 60 * 60)
      }
    })

    // Calculate attendance rate
    const totalDays = attendance.length
    const presentDays = attendance.filter(a => a.check_in_time && a.check_out_time).length
    const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0

    // Calculate leave balance (assuming monthly total of 20 days)
    const usedLeaves = leaves.filter(l => l.status === 'APPROVED').length
    const leaveBalance = Math.max(0, 20 - usedLeaves)

    // Count pending leaves
    const pendingLeaves = leaves.filter(l => l.status === 'PENDING').length

    return {
      hoursThisWeek: Math.round(hoursThisWeek * 10) / 10,
      leaveBalance,
      attendanceRate,
      pendingLeaves
    }
  }

  const dashboardCards = [
    {
      title: 'Profile',
      description: 'View and edit your profile',
      icon: User,
      link: '/profile',
      gradient: 'from-blue-500 via-blue-600 to-cyan-500',
      stats: 'Complete',
      glow: 'blue'
    },
    {
      title: 'Attendance',
      description: 'Track your daily attendance',
      icon: Clock,
      link: '/attendance',
      gradient: 'from-green-500 via-emerald-600 to-teal-500',
      stats: `${dashboardData.stats.attendanceRate}% This Month`,
      glow: 'cyan'
    },
    {
      title: 'Leave Requests',
      description: 'Apply and manage leave',
      icon: Calendar,
      link: '/leave',
      gradient: 'from-purple-500 via-violet-600 to-indigo-500',
      stats: `${dashboardData.stats.pendingLeaves} Pending`,
      glow: 'purple'
    },
    {
      title: 'Payroll',
      description: 'View salary and payslips',
      icon: DollarSign,
      link: '/payroll',
      gradient: 'from-orange-500 via-amber-600 to-yellow-500',
      stats: dashboardData.payroll.length > 0 ? 'Updated' : 'No Records',
      glow: 'blue'
    }
  ]

  const getRecentActivities = () => {
    const activities = []

    // Recent attendance
    if (dashboardData.attendance.length > 0) {
      const latest = dashboardData.attendance[0]
      if (latest.check_in_time) {
        activities.push({
          id: 1,
          type: 'attendance',
          message: `Checked in at ${latest.check_in_time}`,
          time: new Date(latest.date).toLocaleDateString(),
          icon: Clock,
          color: 'text-green-400',
          bg: 'bg-green-500/10'
        })
      }
    }

    // Recent approved leave
    const approvedLeaves = dashboardData.leaves.filter(l => l.status === 'APPROVED')
    if (approvedLeaves.length > 0) {
      const latest = approvedLeaves[0]
      activities.push({
        id: 2,
        type: 'leave',
        message: `Leave approved: ${latest.leave_type || 'Leave'}`,
        time: new Date(latest.applied_date || latest.created_at).toLocaleDateString(),
        icon: CheckCircle,
        color: 'text-green-400',
        bg: 'bg-green-500/10'
      })
    }

    // Recent payroll
    if (dashboardData.payroll.length > 0) {
      const latest = dashboardData.payroll[0]
      activities.push({
        id: 3,
        type: 'payroll',
        message: `Payslip for ${latest.month || 'recent month'} generated`,
        time: 'Recent',
        icon: DollarSign,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10'
      })
    }

    return activities
  }

  const getPendingNotifications = () => {
    const notifications = []

    // Pending leaves
    const pending = dashboardData.leaves.filter(l => l.status === 'PENDING')
    pending.forEach(leave => {
      notifications.push({
        id: `leave-${leave.id}`,
        message: `Leave request pending approval`,
        type: 'info',
        time: new Date(leave.applied_date || leave.created_at).toLocaleDateString(),
        priority: 'medium'
      })
    })

    // Rejected leaves
    const rejected = dashboardData.leaves.filter(l => l.status === 'REJECTED')
    rejected.slice(0, 2).forEach(leave => {
      notifications.push({
        id: `rejected-${leave.id}`,
        message: `Leave request was rejected`,
        type: 'warning',
        time: new Date(leave.applied_date || leave.created_at).toLocaleDateString(),
        priority: 'high'
      })
    })

    return notifications.slice(0, 3)
  }

  const quickStats = [
    {
      label: 'Hours This Week',
      value: dashboardData.stats.hoursThisWeek,
      change: '+' + (dashboardData.stats.hoursThisWeek - 35).toFixed(1),
      trend: dashboardData.stats.hoursThisWeek >= 35 ? 'up' : 'down',
      icon: Activity,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10'
    },
    {
      label: 'Leave Balance',
      value: dashboardData.stats.leaveBalance,
      change: `-${20 - dashboardData.stats.leaveBalance}`,
      trend: 'down',
      icon: Calendar,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10'
    },
    {
      label: 'Attendance Rate',
      value: dashboardData.stats.attendanceRate,
      change: '+5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-400',
      bg: 'bg-green-500/10'
    },
    {
      label: 'Total Records',
      value: dashboardData.attendance.length,
      change: '+' + Math.max(0, dashboardData.attendance.length - 20),
      trend: 'up',
      icon: Star,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8 page-transition">
      {/* Welcome Header */}
      <AnimatedCard className="relative overflow-hidden" hoverEffect="premium" delay={0}>
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-4 mb-4">
              <GlowingAvatar
                src={user?.avatar}
                alt={user?.name|| user?.first_name}
                size="xl"
                glowColor="cyan"
                animated={true}
              />
              <div>
                <h1 className="text-3xl font-bold text-gradient-primary mb-2 animate-slide-in-left">
                  Welcome back, {user?.first_name || user?.name}! 👋
                </h1>
                <p className="text-secondary text-lg animate-slide-in-left" style={{ animationDelay: '200ms' }}>
                  Here's what's happening with your work today.
                </p>
              </div>
            </div>
          </div>
          <div className="hidden md:block animate-slide-in-right">
            <div className={`
              text-center p-6 glass-card-premium rounded-2xl
              ${isDark 
                ? 'bg-gradient-to-br from-slate-800/50 to-slate-700/50' 
                : 'bg-gradient-to-br from-blue-50/80 to-cyan-50/80'
              }
            `}>
              <div className="text-3xl font-bold text-accent mb-2">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour12: false, 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
              <div className="text-sm text-muted">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse-glow" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </AnimatedCard>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <AnimatedCard 
              key={index} 
              hoverEffect="premium" 
              glowColor="blue"
              delay={index * 100}
              className="relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary mb-2">{stat.label}</p>
                  <div className="flex items-baseline space-x-2">
                    <AnimatedCounter 
                      end={stat.value} 
                      className="text-3xl font-bold text-primary"
                      decimals={stat.label.includes('Hours') ? 1 : 0}
                      suffix={stat.label.includes('Rate') ? '%' : ''}
                    />
                    <div className={`flex items-center text-sm font-semibold ${
                      stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      <span>{stat.change}</span>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} animate-bounce-gentle`}>
                  <Icon className="w-8 h-8" />
                </div>
              </div>
              
              <div className="mt-4 w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-2 bg-gradient-to-r ${
                    stat.trend === 'up' 
                      ? 'from-green-500 to-emerald-400' 
                      : 'from-red-500 to-pink-400'
                  } rounded-full animate-shimmer`}
                  style={{ 
                    width: `${Math.min(stat.value, 100)}%`,
                    animationDelay: `${index * 200}ms`
                  }}
                />
              </div>
            </AnimatedCard>
          )
        })}
      </div>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon
          return (
            <AnimatedCard
              key={index}
              hoverEffect="premium"
              glowColor={card.glow}
              delay={index * 150}
              className="group relative overflow-hidden"
            >
              <Link to={card.link} className="block">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${card.gradient} shadow-neon animate-float`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs font-bold text-accent bg-slate-700/50 px-3 py-1 rounded-full border border-slate-600/30">
                    {card.stats}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-secondary group-hover:text-primary transition-colors duration-300">
                  {card.description}
                </p>
                
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">→</span>
                  </div>
                </div>
              </Link>
            </AnimatedCard>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <AnimatedCard hoverEffect="premium" glowColor="blue" delay={600}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary flex items-center">
              <Activity className="w-6 h-6 mr-3 text-accent" />
              Recent Activity
            </h2>
          </div>
          <div className="space-y-4">
            {getRecentActivities().map((activity, index) => {
              const Icon = activity.icon
              return (
                <div 
                  key={activity.id} 
                  className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-slate-700/30 transition-all duration-300 group animate-slide-in-left"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`p-3 rounded-xl ${activity.bg} ${activity.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-primary font-semibold group-hover:text-accent transition-colors duration-300">
                      {activity.message}
                    </p>
                    <p className="text-muted text-sm mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              )
            })}
            {getRecentActivities().length === 0 && (
              <p className="text-center text-muted py-4">No recent activity</p>
            )}
          </div>
        </AnimatedCard>

        {/* Notifications */}
        <AnimatedCard hoverEffect="premium" glowColor="purple" delay={800}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-primary flex items-center">
              <Bell className="w-6 h-6 mr-3 text-accent" />
              Notifications
            </h2>
            {getPendingNotifications().length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full font-bold animate-pulse-glow">
                  {getPendingNotifications().length} new
                </span>
              </div>
            )}
          </div>
          <div className="space-y-4">
            {getPendingNotifications().map((notification, index) => (
              <div 
                key={notification.id} 
                className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-slate-700/30 transition-all duration-300 group animate-slide-in-right"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`p-3 rounded-xl transition-all duration-300 ${
                  notification.type === 'success' ? 'bg-green-500/10 text-green-400' :
                  notification.type === 'warning' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-blue-500/10 text-blue-400'
                } group-hover:scale-110`}>
                  {notification.type === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : notification.type === 'warning' ? (
                    <AlertCircle className="w-5 h-5" />
                  ) : (
                    <Bell className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-primary font-semibold group-hover:text-accent transition-colors duration-300">
                    {notification.message}
                  </p>
                  <p className="text-muted text-sm mt-1">
                    {notification.time}
                  </p>
                </div>
                <div className={`w-2 h-2 rounded-full animate-pulse-glow ${
                  notification.priority === 'high' ? 'bg-red-400' :
                  notification.priority === 'medium' ? 'bg-yellow-400' :
                  'bg-blue-400'
                }`} />
              </div>
            ))}
            {getPendingNotifications().length === 0 && (
              <p className="text-center text-muted py-4">No new notifications</p>
            )}
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}

export default EmployeeDashboard