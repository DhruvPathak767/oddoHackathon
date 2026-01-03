import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getDashboardSummary, getAdminEmployees, getAdminLeaves } from '../../services/adminService'
import { 
  Users, 
  Clock, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  TrendingUp, 
  UserCheck,
  AlertCircle,
  CheckCircle,
  ChevronDown,
  Search
} from 'lucide-react'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import toast from 'react-hot-toast'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [showEmployeeDropdown, setShowEmployeeDropdown] = useState(false)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [employees, setEmployees] = useState([])
  const [pendingApprovals, setPendingApprovals] = useState([])

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch dashboard summary
        const summaryResponse = await getDashboardSummary()
        if (summaryResponse.success) {
          setStats(summaryResponse.data)
        }

        // Fetch employees
        const employeesResponse = await getAdminEmployees({ limit: 100 })
        if (employeesResponse.success) {
          setEmployees(employeesResponse.data)
        }

        // Fetch pending leaves
        const leavesResponse = await getAdminLeaves({ status: 'PENDING' })
        if (leavesResponse.success) {
          setPendingApprovals(leavesResponse.data)
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        toast.error('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }


  const dashboardCards = [
    {
      title: 'Employee Management',
      description: 'Manage employee profiles',
      icon: Users,
      link: '/profile',
      color: 'from-blue-500 to-blue-600',
      stats: `${stats?.totalEmployees || 0} Active`
    },
    {
      title: 'Attendance Overview',
      description: 'Monitor attendance records',
      icon: Clock,
      link: '/attendance',
      color: 'from-green-500 to-green-600',
      stats: `${stats?.presentToday || 0}/${stats?.totalEmployees || 0} Present`
    },
    {
      title: 'Leave Management',
      description: 'Approve leave requests',
      icon: Calendar,
      link: '/leave',
      color: 'from-purple-500 to-purple-600',
      stats: `${stats?.pendingLeaveRequests || 0} Pending`
    },
    {
      title: 'Payroll System',
      description: 'Manage employee payroll',
      icon: DollarSign,
      link: '/payroll',
      color: 'from-orange-500 to-orange-600',
      stats: stats?.payrollGeneratedThisMonth ? 'Generated' : 'Pending'
    },
    {
      title: 'Reports & Analytics',
      description: 'View detailed reports',
      icon: BarChart3,
      link: '/reports',
      color: 'from-teal-500 to-teal-600',
      stats: 'View Reports'
    }
  ]


  // Remove hardcoded employees array since we're fetching from API

  const quickStats = [
    {
      label: 'Total Employees',
      value: stats?.totalEmployees || 0,
      change: '+0',
      trend: 'up',
      icon: Users
    },
    {
      label: 'Present Today',
      value: stats?.presentToday || 0,
      change: '+0',
      trend: 'up',
      icon: UserCheck
    },
    {
      label: 'On Leave',
      value: stats?.onLeaveToday || 0,
      change: '0',
      trend: 'down',
      icon: Calendar
    },
    {
      label: 'Pending Requests',
      value: stats?.pendingLeaveRequests || 0,
      change: '0',
      trend: 'down',
      icon: TrendingUp
    }
  ]

  // Remove hardcoded pendingApprovals since we're fetching from API

  const recentActivities = [
    {
      id: 1,
      message: 'John Smith checked in at 9:00 AM',
      time: '2 hours ago',
      type: 'attendance'
    },
    {
      id: 2,
      message: 'New leave request from Emily Davis',
      time: '3 hours ago',
      type: 'leave'
    },
    {
      id: 3,
      message: 'Payroll processed for November',
      time: '1 day ago',
      type: 'payroll'
    },
    {
      id: 4,
      message: 'Mike Chen profile updated',
      time: '2 days ago',
      type: 'profile'
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              Admin Dashboard 👨‍💼
            </h1>
            <p className="text-secondary">
              Manage your team and monitor company metrics.
            </p>
          </div>
          <div className="hidden md:block">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/50"
            />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <div className={`flex items-center mt-2 text-sm ${
                    stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    <span>{stat.change}</span>
                    <span className="ml-1">vs last week</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${
                  stat.trend === 'up' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Employee Switch Dropdown */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-primary">Employee Overview</h2>
          <div className="relative">
            <button
              onClick={() => setShowEmployeeDropdown(!showEmployeeDropdown)}
              className="flex items-center space-x-2 px-4 py-2 bg-white/70 rounded-lg border border-slate-200/50 hover:bg-white transition-colors"
            >
              <span className="text-sm font-medium text-secondary">
                {selectedEmployee 
                  ? `${selectedEmployee.first_name || ''} ${selectedEmployee.last_name || ''}`.trim() 
                  : 'All Employees'}
              </span>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </button>
            
            {showEmployeeDropdown && (
              <div className="absolute right-0 mt-2 w-64 glass-card rounded-xl shadow-xl border border-white/20 z-50">
                <div className="p-3 border-b border-white/10">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search employees..."
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200/50 bg-white/70 dark:bg-slate-800/70 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    />
                  </div>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <button
                    onClick={() => {
                      setSelectedEmployee(null)
                      setShowEmployeeDropdown(false)
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-white/20 transition-colors"
                  >
                    <div className="font-medium text-primary">All Employees</div>
                    <div className="text-sm text-secondary">View all team members</div>
                  </button>
                  {employees.map((employee) => {
                    const fullName = `${employee.first_name || ''} ${employee.last_name || ''}`.trim() || 'Unknown Employee'
                    const avatar = employee.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random`
                    
                    return (
                      <button
                        key={employee.id}
                        onClick={() => {
                          setSelectedEmployee(employee)
                          setShowEmployeeDropdown(false)
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-white/20 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={avatar}
                            alt={fullName}
                            className="w-8 h-8 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-medium text-primary">{fullName}</div>
                            <div className="text-sm text-secondary">{employee.designation || 'N/A'}</div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {employees.length > 0 ? employees.map((employee) => {
            const fullName = `${employee.first_name || ''} ${employee.last_name || ''}`.trim() || 'Unknown Employee'
            const avatar = employee.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random`
            
            return (
              <div key={employee.id} className="p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl hover:bg-white/70 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={avatar}
                    alt={fullName}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-primary truncate">{fullName}</p>
                    <p className="text-sm text-secondary truncate">{employee.designation || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">{employee.department || 'N/A'}</span>
                  <span className={`status-badge ${
                    employee.status === 'ACTIVE' ? 'status-present' : 'status-leave'
                  }`}>
                    {employee.status || 'N/A'}
                  </span>
                </div>
              </div>
            )
          }) : (
            <div className="col-span-4 text-center py-8 text-secondary">
              No employees found
            </div>
          )}
        </div>
      </div>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon
          return (
            <Link
              key={index}
              to={card.link}
              className="group glass-card rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${card.color} shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-medium text-muted bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                  {card.stats}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-primary-600 transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-secondary">
                {card.description}
              </p>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approvals */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-primary">Pending Approvals</h2>
            <AlertCircle className="w-5 h-5 text-orange-500" />
          </div>
          <div className="space-y-4">
            {pendingApprovals.length > 0 ? pendingApprovals.map((approval) => {
              const fullName = `${approval.first_name || ''} ${approval.last_name || ''}`.trim() || 'Unknown'
              const avatar = approval.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random`
              const startDate = approval.start_date ? new Date(approval.start_date).toLocaleDateString() : 'N/A'
              const endDate = approval.end_date ? new Date(approval.end_date).toLocaleDateString() : 'N/A'
              
              return (
                <div key={approval.id} className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <img
                      src={avatar}
                      alt={fullName}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium text-primary">{fullName}</p>
                      <p className="text-sm text-secondary">{approval.leave_type || 'Leave Request'}</p>
                      <p className="text-xs text-muted">{startDate} - {endDate}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-800/40 transition-colors">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-800/40 transition-colors">
                      <AlertCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            }) : (
              <div className="text-center py-8 text-secondary">
                No pending approvals
              </div>
            )}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200/50">
            <Link to="/leave" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all leave requests
            </Link>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-primary">Recent Activities</h2>
            <BarChart3 className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'attendance' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                  activity.type === 'leave' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' :
                  activity.type === 'payroll' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                  'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                }`}>
                  {activity.type === 'attendance' ? (
                    <Clock className="w-4 h-4" />
                  ) : activity.type === 'leave' ? (
                    <Calendar className="w-4 h-4" />
                  ) : activity.type === 'payroll' ? (
                    <DollarSign className="w-4 h-4" />
                  ) : (
                    <Users className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-primary">
                    {activity.message}
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200/50">
            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all activities
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard