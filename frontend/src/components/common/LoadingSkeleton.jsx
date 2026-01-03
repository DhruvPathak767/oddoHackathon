import React from 'react'

const LoadingSkeleton = ({ 
  variant = 'card', 
  count = 1, 
  className = '',
  height = 'h-4',
  width = 'w-full'
}) => {
  const skeletons = Array.from({ length: count }, (_, index) => {
    switch (variant) {
      case 'card':
        return (
          <div key={index} className={`glass-card rounded-xl p-6 animate-pulse ${className}`} style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl loading-skeleton"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 loading-skeleton"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2 loading-skeleton"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded loading-skeleton"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6 loading-skeleton"></div>
            </div>
          </div>
        )
      
      case 'table-row':
        return (
          <tr key={index} className="animate-pulse">
            <td className="py-4 px-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
            </td>
            <td className="py-4 px-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
            </td>
            <td className="py-4 px-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
            </td>
            <td className="py-4 px-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
            </td>
          </tr>
        )
      
      case 'avatar':
        return (
          <div key={index} className={`animate-pulse ${className}`}>
            <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
          </div>
        )
      
      case 'text':
        return (
          <div key={index} className={`animate-pulse ${className}`}>
            <div className={`bg-slate-200 dark:bg-slate-700 rounded ${height} ${width}`}></div>
          </div>
        )
      
      case 'dashboard-stats':
        return (
          <div key={index} className={`glass-card rounded-xl p-6 animate-pulse ${className}`}>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
                <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
              </div>
              <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
            </div>
          </div>
        )
      
      default:
        return (
          <div key={index} className={`animate-pulse ${className}`}>
            <div className={`bg-slate-200 dark:bg-slate-700 rounded ${height} ${width}`}></div>
          </div>
        )
    }
  })

  return count === 1 ? skeletons[0] : <>{skeletons}</>
}

export default LoadingSkeleton