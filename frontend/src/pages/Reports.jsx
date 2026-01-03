import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Download, 
  Calendar, 
  Users, 
  Clock, 
  DollarSign,
  Filter,
  RefreshCw,
  FileText,
  Eye,
  ChevronDown
} from 'lucide-react'

const Reports = () => {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')
  const [selectedReport, setSelectedReport] = useState('attendance')
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  })

  const reportTypes = [
    { id: 'attendance', name: 'Attendance Report', icon: Clock, color: 'text-blue-600' },
    { id: 'leave', name: 'Leave Statistics', icon: Calendar, color: 'text-green-600' },
    { id: 'payroll', name: 'Payroll Summary', icon: DollarSign, color: 'text-purple-600' },
    { id: 'performance', name: 'Performance Metrics', icon: TrendingUp, color: 'text-orange-600' }
  ]

  const attendanceStats = {
    totalEmployees: 24,
    presentToday: 22,
    absentToday: 2,
    averageAttendance: 92.5,
    lateArrivals: 3,
    earlyDepartures: 1
  }

  const leaveStats = {
    totalRequests: 45,
    approved: 38,
    pending: 5,
    rejected: 2,
    mostUsedType: 'Paid Leave',
    averageDays: 3.2
  }

  const payrollStats = {
    totalPayroll: 2450000,
    averageSalary: 85000,
    highestSalary: 120000,
    lowestSalary: 45000,
    totalBonuses: 125000,
    totalDeductions: 245000
  }

  const departmentData = [
    { name: 'Engineering', employees: 12, attendance: 95, avgSalary: 95000 },
    { name: 'Marketing', employees: 6, attendance: 88, avgSalary: 75000 },
    { name: 'Sales', employees: 8, attendance: 92, avgSalary: 70000 },
    { name: 'HR', employees: 3, attendance: 97, avgSalary: 85000 },
    { name: 'Finance', employees: 4, attendance: 94, avgSalary: 80000 }
  ]

  const monthlyTrends = [
    { month: 'Jan', attendance: 92, leaves: 12, payroll: 245000 },
    { month: 'Feb', attendance: 89, leaves: 15, payroll: 248000 },
    { month: 'Mar', attendance: 94, leaves: 8, payroll: 252000 },
    { month: 'Apr', attendance: 91, leaves: 18, payroll: 255000 },
    { month: 'May', attendance: 96, leaves: 6, payroll: 258000 },
    { month: 'Jun', attendance: 93, leaves: 22, payroll: 260000 }
  ]

  const recentReports = [
    { id: 1, name: 'Monthly Attendance Report - January 2024', type: 'Attendance', date: '2024-01-31', size: '2.4 MB' },
    { id: 2, name: 'Leave Analysis Q4 2023', type: 'Leave', date: '2024-01-15', size: '1.8 MB' },
    { id: 3, name: 'Payroll Summary December 2023', type: 'Payroll', date: '2024-01-05', size: '3.2 MB' },
    { id: 4, name: 'Department Performance Report', type: 'Performance', date: '2023-12-28', size: '4.1 MB' }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const generateReport = () => {
    // Mock report generation
    setTimeout(() => {
      const reportName = `${reportTypes.find(r => r.id === selectedReport)?.name} - ${new Date().toLocaleDateString()}`
      // In a real app, this would trigger a download
      alert(`Report "${reportName}" has been generated and will be downloaded shortly.`)
    }, 1000)
  }

  const ChartPlaceholder = ({ type, title, data }) => (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-primary">{title}</h3>
        <div className="flex space-x-2">
          <button className="p-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
            <Eye className="w-4 h-4 text-muted" />
          </button>
          <button className="p-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
            <Download className="w-4 h-4 text-muted" />
          </button>
        </div>
      </div>
      <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-lg flex items-center justify-center">
        <div className="text-center">
          {type === 'bar' && <BarChart3 className="w-12 h-12 text-muted mx-auto mb-2" />}
          {type === 'pie' && <PieChart className="w-12 h-12 text-muted mx-auto mb-2" />}
          {type === 'line' && <TrendingUp className="w-12 h-12 text-muted mx-auto mb-2" />}
          <p className="text-muted text-sm">{title} Chart</p>
          <p className="text-xs text-muted mt-1">Interactive chart would appear here</p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Reports & Analytics</h1>
          <p className="text-secondary mt-1">Comprehensive insights into your organization's performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button
            onClick={generateReport}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Report Controls */}
      <div className="glass-card rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Report Type</label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 dark:bg-slate-800/70 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            >
              {reportTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Period</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Start Date</label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
              className="w-full px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">End Date</label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
              className="w-full px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary mb-1">Total Employees</p>
              <p className="text-2xl font-bold text-primary">{attendanceStats.totalEmployees}</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">+2 this month</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary mb-1">Avg Attendance</p>
              <p className="text-2xl font-bold text-primary">{attendanceStats.averageAttendance}%</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">+2.5% vs last month</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary mb-1">Total Payroll</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(payrollStats.totalPayroll)}</p>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">Monthly total</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
              <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary mb-1">Leave Requests</p>
              <p className="text-2xl font-bold text-primary">{leaveStats.totalRequests}</p>
              <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">{leaveStats.pending} pending</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
              <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPlaceholder 
          type="bar" 
          title="Monthly Attendance Trends" 
          data={monthlyTrends}
        />
        <ChartPlaceholder 
          type="pie" 
          title="Leave Distribution by Type" 
          data={leaveStats}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPlaceholder 
          type="line" 
          title="Payroll Trends" 
          data={monthlyTrends}
        />
        <ChartPlaceholder 
          type="bar" 
          title="Department Performance" 
          data={departmentData}
        />
      </div>

      {/* Department Breakdown */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-primary mb-6">Department Analytics</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200/50 dark:border-slate-700/20">
                <th className="text-left py-3 px-4 font-medium text-secondary">Department</th>
                <th className="text-left py-3 px-4 font-medium text-secondary">Employees</th>
                <th className="text-left py-3 px-4 font-medium text-secondary">Attendance Rate</th>
                <th className="text-left py-3 px-4 font-medium text-secondary">Avg Salary</th>
                <th className="text-left py-3 px-4 font-medium text-secondary">Performance</th>
              </tr>
            </thead>
            <tbody>
              {departmentData.map((dept, index) => (
                <tr key={index} className="border-b border-slate-100/50 dark:border-slate-700/10 hover:bg-white/30 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-4 px-4 font-medium text-primary">{dept.name}</td>
                  <td className="py-4 px-4 text-primary">{dept.employees}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-primary-500 h-2 rounded-full"
                          style={{ width: `${dept.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-primary">{dept.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-primary">{formatCurrency(dept.avgSalary)}</td>
                  <td className="py-4 px-4">
                    <span className={`status-badge ${
                      dept.attendance >= 95 ? 'status-approved' : 
                      dept.attendance >= 90 ? 'status-pending' : 'status-rejected'
                    }`}>
                      {dept.attendance >= 95 ? 'Excellent' : 
                       dept.attendance >= 90 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-primary">Recent Reports</h2>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-xl hover:bg-white/70 dark:hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-primary">{report.name}</p>
                  <p className="text-sm text-muted">{report.type} • {report.size} • {report.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-muted hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-muted hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports