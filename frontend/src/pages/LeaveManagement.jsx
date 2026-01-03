import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  Calendar, Plus, Clock, CheckCircle, XCircle, AlertCircle, Filter, Search,
  MessageSquare, User, Loader
} from 'lucide-react'
import toast from 'react-hot-toast'
import * as leaveService from '../services/leaveService'

const LeaveManagement = () => {
  const { user, isAdmin } = useAuth()
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [leaves, setLeaves] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')
  
  const [leaveForm, setLeaveForm] = useState({
    leaveType: 'PAID',
    startDate: '',
    endDate: '',
    reason: ''
  })

  const leaveTypes = [
    { value: 'PAID', label: 'Paid Leave' },
    { value: 'SICK', label: 'Sick Leave' },
    { value: 'UNPAID', label: 'Unpaid Leave' }
  ]

  useEffect(() => {
    loadLeaves()
  }, [isAdmin])

  const loadLeaves = async () => {
    setLoading(true)
    try {
      const response = isAdmin 
        ? await leaveService.getAllLeaves()
        : await leaveService.getMyLeaves()
      
      if (response.success) {
        setLeaves(response.data || [])
      }
    } catch (error) {
      console.error('Failed to load leaves:', error)
      toast.error('Failed to load leave requests')
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setLeaveForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleApplyLeave = async (e) => {
    e.preventDefault()
    try {
      const response = await leaveService.applyLeave(leaveForm)
      if (response.success) {
        toast.success('Leave request submitted successfully!')
        setShowApplyModal(false)
        setLeaveForm({ leaveType: 'PAID', startDate: '', endDate: '', reason: '' })
        loadLeaves()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply leave')
    }
  }

  const handleApproveLeave = async (leaveId) => {
    try {
      const response = await leaveService.approveLeave(leaveId)
      if (response.success) {
        toast.success('Leave request approved!')
        loadLeaves()
      }
    } catch (error) {
      toast.error('Failed to approve leave')
    }
  }

  const handleRejectLeave = async (leaveId) => {
    try {
      const response = await leaveService.rejectLeave(leaveId)
      if (response.success) {
        toast.success('Leave request rejected!')
        loadLeaves()
      }
    } catch (error) {
      toast.error('Failed to reject leave')
    }
  }

  const getStatusBadge = (status) => {
    const baseClasses = "status-badge"
    switch (status?.toUpperCase()) {
      case 'APPROVED':
        return `${baseClasses} status-approved`
      case 'REJECTED':
        return `${baseClasses} status-rejected`
      case 'PENDING':
        return `${baseClasses} status-pending`
      default:
        return `${baseClasses} bg-slate-100 text-slate-800`
    }
  }

  const getStatusIcon = (status) => {
    switch (status?.toUpperCase()) {
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'REJECTED':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'PENDING':
        return <Clock className="w-4 h-4 text-orange-600" />
      default:
        return <AlertCircle className="w-4 h-4 text-slate-400" />
    }
  }

  const filteredLeaves = leaves.filter(leave => {
    if (filterStatus === 'all') return true
    return leave.status?.toUpperCase() === filterStatus.toUpperCase()
  })

  const calculateDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end - start)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">
            {isAdmin ? 'Leave Management' : 'My Leave Requests'}
          </h1>
          <p className="text-secondary mt-1">
            {isAdmin ? 'Manage employee leave requests and approvals' : 'Apply for leave and track your requests'}
          </p>
        </div>
        {!isAdmin && (
          <button
            onClick={() => setShowApplyModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Apply Leave</span>
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center space-x-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200/50 bg-white/70 dark:bg-slate-800/70 dark:border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          >
            <option value="all">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {/* Leave Requests */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-primary mb-6">
          {isAdmin ? 'Leave Requests' : 'My Leave History'}
        </h2>
        <div className="space-y-4">
          {filteredLeaves.map((leave) => (
            <div key={leave.id} className="p-6 bg-white/50 dark:bg-slate-800/50 rounded-xl hover:bg-white/70 dark:hover:bg-slate-700/50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {isAdmin && leave.employee_name && (
                      <h3 className="font-semibold text-primary">{leave.employee_name}</h3>
                    )}
                    <span className="status-badge bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                      {leave.leave_type || 'PAID'}
                    </span>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(leave.status)}
                      <span className={getStatusBadge(leave.status)}>
                        {leave.status}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted">Duration:</span>
                      <p className="font-medium text-primary">
                        {new Date(leave.start_date).toLocaleDateString()} - {new Date(leave.end_date).toLocaleDateString()}
                      </p>
                      <p className="text-muted">{calculateDays(leave.start_date, leave.end_date)} day(s)</p>
                    </div>
                    <div>
                      <span className="text-muted">Reason:</span>
                      <p className="font-medium text-primary">{leave.reason}</p>
                    </div>
                    <div>
                      <span className="text-muted">Applied:</span>
                      <p className="font-medium text-primary">
                        {new Date(leave.applied_date || leave.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                {isAdmin && leave.status === 'PENDING' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleApproveLeave(leave.id)}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-1"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleRejectLeave(leave.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {filteredLeaves.length === 0 && (
            <p className="text-center text-secondary py-8">No leave requests found</p>
          )}
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-primary mb-6">Apply for Leave</h2>
            <form onSubmit={handleApplyLeave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Leave Type</label>
                <select
                  name="leaveType"
                  value={leaveForm.leaveType}
                  onChange={handleFormChange}
                  className="input-field"
                  required
                >
                  {leaveTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={leaveForm.startDate}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={leaveForm.endDate}
                    onChange={handleFormChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>
              {leaveForm.startDate && leaveForm.endDate && (
                <div className="p-3 bg-primary-50/50 rounded-lg">
                  <p className="text-sm text-primary-700">
                    Duration: {calculateDays(leaveForm.startDate, leaveForm.endDate)} day(s)
                  </p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Reason</label>
                <textarea
                  name="reason"
                  value={leaveForm.reason}
                  onChange={handleFormChange}
                  className="input-field"
                  rows="3"
                  placeholder="Brief reason for leave"
                  required
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default LeaveManagement