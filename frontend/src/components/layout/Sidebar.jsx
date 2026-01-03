import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { 
  LayoutDashboard, 
  User, 
  Clock, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  LogOut,
  X,
  Briefcase,
  ChevronRight
} from 'lucide-react'
import GlowingAvatar from '../animated/GlowingAvatar'

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout, isAdmin } = useAuth()
  const location = useLocation()
  const [hoveredItem, setHoveredItem] = useState(null)

  const employeeNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, color: 'blue' },
    { name: 'Profile', href: '/profile', icon: User, color: 'cyan' },
    { name: 'Attendance', href: '/attendance', icon: Clock, color: 'green' },
    { name: 'Leave Requests', href: '/leave', icon: Calendar, color: 'purple' },
    { name: 'Payroll', href: '/payroll', icon: DollarSign, color: 'yellow' },
  ]

  const adminNavItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, color: 'blue' },
    { name: 'Profile', href: '/profile', icon: User, color: 'cyan' },
    { name: 'Attendance', href: '/attendance', icon: Clock, color: 'green' },
    { name: 'Leave Management', href: '/leave', icon: Calendar, color: 'purple' },
    { name: 'Payroll', href: '/payroll', icon: DollarSign, color: 'yellow' },
    { name: 'Reports', href: '/reports', icon: BarChart3, color: 'pink' },
  ]

  const navItems = isAdmin ? adminNavItems : employeeNavItems

  const handleLogout = () => {
    logout()
    onClose()
  }

  const getIconColor = (color, isActive, isHovered) => {
    if (isActive || isHovered) {
      switch (color) {
        case 'blue': return 'text-blue-400'
        case 'cyan': return 'text-cyan-400'
        case 'green': return 'text-green-400'
        case 'purple': return 'text-purple-400'
        case 'yellow': return 'text-yellow-400'
        case 'pink': return 'text-pink-400'
        default: return 'text-blue-400'
      }
    }
    return 'text-secondary'
  }

  return (
    <>
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-80 transform transition-all duration-700 ease-out lg:translate-x-0 
        ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 lg:opacity-100'}
      `}>
        <div className="flex flex-col h-full glass-card-premium rounded-r-3xl border-r border-slate-700/30 dark:border-slate-700/30 border-slate-200/50 bg-mesh">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-slate-700/30 dark:border-slate-700/30 border-slate-200/50">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center animate-float shadow-neon">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 rounded-2xl animate-pulse-glow opacity-50" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient-primary">Dayflow</h1>
                <p className="text-sm text-muted animate-pulse">HR Management</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden btn-ghost p-3 rounded-xl"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User info */}
          <div className="p-8 border-b border-slate-700/30 dark:border-slate-700/30 border-slate-200/50">
            <div className="flex items-center space-x-4">
              <GlowingAvatar
                src={user?.avatar}
                alt={user?.name}
                size="lg"
                glowColor={isAdmin ? 'purple' : 'blue'}
                animated={true}
              />
              <div className="flex-1 min-w-0">
                <p className="text-lg font-bold text-primary truncate animate-slide-in-left">
                  {user?.name}
                </p>
                <p className="text-sm text-muted truncate animate-slide-in-left" style={{ animationDelay: '100ms' }}>
                  {user?.position}
                </p>
                <div className="mt-2 animate-slide-in-left" style={{ animationDelay: '200ms' }}>
                  <span className={`
                    inline-flex items-center px-3 py-1 rounded-full text-xs font-bold
                    ${isAdmin 
                      ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 dark:text-purple-300 text-purple-700 border border-purple-500/30 dark:border-purple-500/30 border-purple-300/50' 
                      : 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 dark:text-blue-300 text-blue-700 border border-blue-500/30 dark:border-blue-500/30 border-blue-300/50'
                    }
                    shadow-lg backdrop-blur-sm
                  `}>
                    {isAdmin ? '👑 Admin' : '👤 Employee'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              const isHovered = hoveredItem === item.name
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`
                    sidebar-link group relative
                    ${isActive ? 'active' : ''}
                    animate-slide-in-left
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4 relative z-10">
                    <div className={`
                      p-2 rounded-xl transition-all duration-300
                      ${isActive || isHovered 
                        ? 'bg-gradient-to-br from-slate-700/50 to-slate-600/50 dark:from-slate-700/50 dark:to-slate-600/50 from-slate-200/50 to-slate-300/50 shadow-lg' 
                        : 'bg-slate-800/30 dark:bg-slate-800/30 bg-slate-100/30'
                      }
                    `}>
                      <Icon className={`
                        w-6 h-6 transition-all duration-300
                        ${getIconColor(item.color, isActive, isHovered)}
                      `} />
                    </div>
                    <span className="font-semibold text-lg">{item.name}</span>
                    <ChevronRight className={`
                      w-5 h-5 ml-auto transition-all duration-300
                      ${isActive || isHovered ? 'opacity-100 translate-x-1' : 'opacity-0'}
                    `} />
                  </div>
                  
                  {/* Animated background */}
                  {(isActive || isHovered) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700/20 dark:via-slate-700/20 via-slate-300/20 to-transparent rounded-2xl animate-shimmer" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-6 border-t border-slate-700/30 dark:border-slate-700/30 border-slate-200/50">
            <button
              onClick={handleLogout}
              className="
                flex items-center space-x-4 w-full px-6 py-4 rounded-2xl 
                text-red-400 hover:text-red-300 
                bg-red-900/20 hover:bg-red-900/30
                border border-red-800/30 hover:border-red-700/50
                transition-all duration-300 group
                shadow-lg hover:shadow-red-500/20
                transform hover:scale-105 active:scale-95
              "
            >
              <div className="p-2 rounded-xl bg-red-900/30 group-hover:bg-red-800/40 transition-all duration-300">
                <LogOut className="w-5 h-5" />
              </div>
              <span className="font-semibold text-lg">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar