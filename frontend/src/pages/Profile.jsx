import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  User, Mail, Phone, MapPin, Briefcase, Building, Calendar, DollarSign,
  Edit3, Save, X, Loader
} from 'lucide-react'
import toast from 'react-hot-toast'
import * as employeeService from '../services/employeeService'

const Profile = () => {
  const { user, isAdmin } = useAuth()
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState(null)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    setLoading(true)
    try {
      const response = await employeeService.getMyProfile()
      if (response.success && response.data) {
        setProfileData(response.data)
        setFormData(response.data)
      }
    } catch (error) {
      console.error('Failed to load profile:', error)
      toast.error('Failed to load profile data')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    try {
      const response = await employeeService.updateMyProfile(formData)
      if (response.success) {
        setProfileData(formData)
        setIsEditing(false)
        toast.success('Profile updated successfully!')
        loadProfile() // Refresh data
      }
    } catch (error) {
      console.error('Profile update failed:', error)
      toast.error(error.response?.data?.message || 'Failed to update profile')
    }
  }

  const handleCancel = () => {
    setFormData(profileData)
    setIsEditing(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  const personalInfo = [
    { label: 'First Name', value: formData.first_name || '', field: 'first_name', icon: User, editable: true },
    { label: 'Last Name', value: formData.last_name || '', field: 'last_name', icon: User, editable: true },
    { label: 'Email', value: formData.email || '', field: 'email', icon: Mail, editable: false },
    { label: 'Phone', value: formData.phone || '', field: 'phone', icon: Phone, editable: true },
    { label: 'Address', value: formData.address || '', field: 'address', icon: MapPin, editable: true }
  ]

  const jobInfo = [
    { label: 'Employee ID', value: formData.employee_id || '', field: 'employee_id', icon: Briefcase, editable: false },
    { label: 'Department', value: formData.department || '', field: 'department', icon: Building, editable: isAdmin },
    { label: 'Designation', value: formData.designation || '', field: 'designation', icon: User, editable: isAdmin },
    { label: 'Join Date', value: formData.date_of_joining || '', field: 'date_of_joining', icon: Calendar, editable: isAdmin }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Profile</h1>
          <p className="text-secondary mt-1">Manage your personal and professional information</p>
        </div>
        <div className="flex space-x-3">
          {isEditing ? (
            <>
              <button onClick={handleCancel} className="btn-secondary flex items-center space-x-2">
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
              <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)} className="btn-primary flex items-center space-x-2">
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
              {formData.first_name?.charAt(0)}{formData.last_name?.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-primary mb-2">{formData.first_name} {formData.last_name}</h2>
            <p className="text-secondary mb-1">{formData.designation}</p>
            <p className="text-sm text-muted mb-4">{formData.department}</p>
            <div className="flex items-center justify-center space-x-2 mb-6">
              <span className={`status-badge ${
                isAdmin ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
              }`}>
                {formData.role}
              </span>
              <span className="status-badge status-present">{formData.status || 'ACTIVE'}</span>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-primary mb-6 flex items-center">
              <User className="w-5 h-5 mr-2 text-primary-600" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {personalInfo.map((info, index) => {
                const Icon = info.icon
                const canEdit = isEditing && info.editable
                
                return (
                  <div key={index}>
                    <label className="block text-sm font-medium text-secondary mb-2 flex items-center">
                      <Icon className="w-4 h-4 mr-2 text-muted" />
                      {info.label}
                    </label>
                    {canEdit ? (
                      <input
                        type={info.field === 'email' ? 'email' : 'text'}
                        name={info.field}
                        value={info.value}
                        onChange={handleChange}
                        className="input-field"
                      />
                    ) : (
                      <div className="p-3 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl text-primary">
                        {info.value || 'N/A'}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Job Information */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-primary mb-6 flex items-center">
              <Briefcase className="w-5 h-5 mr-2 text-primary-600" />
              Job Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobInfo.map((info, index) => {
                const Icon = info.icon
                const canEdit = isEditing && info.editable
                
                return (
                  <div key={index}>
                    <label className="block text-sm font-medium text-secondary mb-2 flex items-center">
                      <Icon className="w-4 h-4 mr-2 text-muted" />
                      {info.label}
                    </label>
                    {canEdit ? (
                      info.field === 'date_of_joining' ? (
                        <input
                          type="date"
                          name={info.field}
                          value={info.value}
                          onChange={handleChange}
                          className="input-field"
                        />
                      ) : (
                        <input
                          type="text"
                          name={info.field}
                          value={info.value}
                          onChange={handleChange}
                          className="input-field"
                        />
                      )
                    ) : (
                      <div className="p-3 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl text-primary">
                        {info.value || 'N/A'}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Salary Information */}
          {formData.salary !== null && (
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-primary mb-6 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
                Salary Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">
                    Annual Salary
                  </label>
                  <div className="p-3 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl text-primary">
                    ${formData.salary || '0'}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">
                    Payment Frequency
                  </label>
                  <div className="p-3 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl text-primary">
                    Monthly
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile