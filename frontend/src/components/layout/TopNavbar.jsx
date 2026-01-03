import React, { useState } from 'react'
import { Menu, Bell, Search, ChevronDown, Zap } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import ThemeToggle from '../common/ThemeToggle'
import GlowingAvatar from '../animated/GlowingAvatar'

const TopNavbar = ({ onMenuClick, user }) => {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const { isDark } = useTheme()
  // Notifications and profile panels stay open until user clicks the button again
  // They don't close when clicking outside

  const notifications = [
    { id: 1, text: 'Your leave request has been approved', time: '2 hours ago', unread: true, type: 'success' },
    { id: 2, text: 'Monthly payroll has been processed', time: '1 day ago', unread: true, type: 'info' },
    { id: 3, text: 'Team meeting scheduled for tomorrow', time: '2 days ago', unread: false, type: 'info' },
    { id: 4, text: 'Performance review due next week', time: '3 days ago', unread: false, type: 'warning' },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅'
      case 'warning':
        return '⚠️'
      case 'info':
      default:
        return '📢'
    }
  }

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-80 z-30 h-20">
      <div className="glass-card-premium h-full border-b border-slate-700/30 bg-mesh">
        <div className="flex items-center justify-between h-full px-8">
          {/* Left side */}
          <div className="flex items-center space-x-6">
            <button
              onClick={onMenuClick}
              className="lg:hidden btn-ghost p-3 rounded-xl"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="hidden md:flex items-center space-x-6">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-accent transition-colors" />
                <input
                  type="text"
                  placeholder="Search anything..."
                  className={`
                    input-field pl-12 pr-6 py-3 w-80 
                    ${isDark 
                      ? 'bg-slate-800/50 border-slate-600/30 focus:border-cyan-500/50 focus:bg-slate-700/50' 
                      : 'bg-white/80 border-gray-200/50 focus:border-blue-500/50 focus:bg-white'
                    }
                    placeholder:text-slate-400
                    transition-all duration-300
                  `}
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Quick Action */}
            <button className={`
              btn-ghost p-3 rounded-xl
              ${isDark 
                ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/20 hover:border-yellow-400/40 text-yellow-400 hover:text-yellow-300 shadow-yellow-500/20' 
                : 'bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border-yellow-400/30 hover:border-yellow-500/50 text-yellow-600 hover:text-yellow-700 shadow-yellow-400/20'
              }
              border shadow-lg hover:shadow-xl
              transform hover:scale-105 active:scale-95
              transition-all duration-300
            `}>
              <Zap className="w-5 h-5" />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`
                  relative btn-ghost p-3 rounded-xl
                  ${isDark 
                    ? 'bg-slate-800/50 hover:bg-slate-700/60 border-slate-600/30 hover:border-slate-500/50' 
                    : 'bg-white/80 hover:bg-white border-gray-200/50 hover:border-gray-300/50'
                  }
                  border transition-all duration-300
                  transform hover:scale-105 active:scale-95
                `}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="
                    absolute -top-1 -right-1 w-6 h-6 
                    bg-gradient-to-r from-red-500 to-pink-500 
                    text-white text-xs rounded-full 
                    flex items-center justify-center 
                    animate-pulse-glow font-bold
                    shadow-lg shadow-red-500/30
                  ">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="
                  absolute right-0 mt-4 w-96 glass-card-premium rounded-2xl 
                  shadow-depth border border-slate-700/30 z-50 
                  animate-slide-in-right overflow-hidden
                ">
                  <div className={`p-6 border-b border-slate-700/30 ${
                    isDark 
                      ? 'bg-gradient-to-r from-slate-800/50 to-slate-700/50' 
                      : 'bg-gradient-to-r from-gray-50/80 to-white/80'
                  }`}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-xl text-primary">Notifications</h3>
                      <span className="text-sm text-accent font-semibold">{unreadCount} new</span>
                    </div>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notification, index) => (
                      <div
                        key={notification.id}
                        className={`
                          p-6 border-b border-slate-700/20 
                          ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-gray-50/50'}
                          transition-all duration-300
                          ${notification.unread 
                            ? isDark 
                              ? 'bg-blue-900/20 border-l-4 border-l-blue-400' 
                              : 'bg-blue-50/50 border-l-4 border-l-blue-500'
                            : ''
                          }
                          animate-slide-in-right
                        `}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-start space-x-3">
                          <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                          <div className="flex-1">
                            <p className="text-sm text-primary font-medium">{notification.text}</p>
                            <p className="text-xs text-muted mt-1">{notification.time}</p>
                          </div>
                          {notification.unread && (
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse-glow" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={`p-6 ${
                    isDark 
                      ? 'bg-gradient-to-r from-slate-800/50 to-slate-700/50' 
                      : 'bg-gradient-to-r from-gray-50/80 to-white/80'
                  }`}>
                    <button className="text-sm text-accent hover:text-cyan-300 font-semibold transition-colors">
                      View all notifications →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className={`
                  flex items-center space-x-3 btn-ghost px-4 py-3 rounded-xl
                  ${isDark 
                    ? 'bg-slate-800/50 hover:bg-slate-700/60 border-slate-600/30 hover:border-slate-500/50' 
                    : 'bg-white/80 hover:bg-white border-gray-200/50 hover:border-gray-300/50'
                  }
                  border transition-all duration-300
                  transform hover:scale-105 active:scale-95
                `}
              >
                <GlowingAvatar
                  src={user?.avatar}
                  alt={user?.name}
                  size="sm"
                  glowColor="cyan"
                  animated={true}
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-bold text-primary">{user?.name}</p>
                  <p className="text-xs text-accent">{user?.position}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-secondary transition-transform duration-300 group-hover:rotate-180" />
              </button>

              {showProfile && (
                <div className="
                  absolute right-0 mt-4 w-64 glass-card-premium rounded-2xl 
                  shadow-depth border border-slate-700/30 z-50 
                  animate-slide-in-right overflow-hidden
                ">
                  <div className={`p-6 border-b border-slate-700/30 ${
                    isDark 
                      ? 'bg-gradient-to-r from-slate-800/50 to-slate-700/50' 
                      : 'bg-gradient-to-r from-gray-50/80 to-white/80'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <GlowingAvatar
                        src={user?.avatar}
                        alt={user?.name}
                        size="md"
                        glowColor="cyan"
                        animated={true}
                      />
                      <div>
                        <p className="font-bold text-primary">{user?.name}</p>
                        <p className="text-sm text-accent">{user?.position}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <button className={`
                      w-full text-left px-4 py-3 text-sm text-secondary 
                      hover:text-primary 
                      ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-gray-50/50'}
                      rounded-xl transition-all duration-300
                      transform hover:translate-x-1
                    `}>
                      ⚙️ Settings
                    </button>
                    <button className={`
                      w-full text-left px-4 py-3 text-sm text-secondary 
                      hover:text-primary 
                      ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-gray-50/50'}
                      rounded-xl transition-all duration-300
                      transform hover:translate-x-1
                    `}>
                      💬 Help & Support
                    </button>
                    <button className={`
                      w-full text-left px-4 py-3 text-sm text-secondary 
                      hover:text-primary 
                      ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-gray-50/50'}
                      rounded-xl transition-all duration-300
                      transform hover:translate-x-1
                    `}>
                      🔔 Preferences
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopNavbar