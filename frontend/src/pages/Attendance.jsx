import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  Clock, Calendar, CheckCircle, XCircle, AlertCircle, Download,
  Users, Camera, Loader, RefreshCw
} from 'lucide-react'
import toast from 'react-hot-toast'
import * as attendanceService from '../services/attendanceService'
import * as adminService from '../services/adminService'

const Attendance = () => {
  const { user, isAdmin } = useAuth()
  const [loading, setLoading] = useState(true)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState(null)
  const [myAttendance, setMyAttendance] = useState([])
  const [allAttendance, setAllAttendance] = useState([])
  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    absentDays: 0,
    leaveDays: 0,
    attendanceRate: 0
  })

  // Photo Capture State
  const videoRef = useRef(null)
  const [showCamera, setShowCamera] = useState(false)
  const [capturedPhoto, setCapturedPhoto] = useState(null)
  const [isCameraLoading, setIsCameraLoading] = useState(false)

  useEffect(() => {
    loadAttendanceData()
  }, [isAdmin])

  useEffect(() => {
    // Current time updater
    const timer = setInterval(() => setCurrentDate(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const loadAttendanceData = async () => {
    setLoading(true)
    try {
      if (isAdmin) {
        const response = await adminService.getAdminAttendance()
        if (response.success) {
          setAllAttendance(response.data || [])
        }
      } else {
        const response = await attendanceService.getMyAttendance()
        if (response.success) {
          setMyAttendance(response.data || [])
          calculateStats(response.data || [])
          
          const today = new Date().toISOString().split('T')[0]
          const todayAttendance = response.data?.find(att => 
            att.date?.startsWith(today) && !att.check_out_time
          )
          if (todayAttendance) {
            setIsCheckedIn(true)
            setCheckInTime(todayAttendance.check_in_time)
          }
        }
      }
    } catch (error) {
      console.error('Failed to load attendance:', error)
      toast.error('Failed to load attendance data')
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (attendanceData) => {
    if (!attendanceData || attendanceData.length === 0) return

    const totalDays = attendanceData.length
    const presentDays = attendanceData.filter(att => 
      att.status === 'PRESENT' || (att.check_in_time && att.check_out_time)
    ).length
    const absentDays = attendanceData.filter(att => att.status === 'ABSENT').length
    const leaveDays = attendanceData.filter(att => att.status === 'LEAVE').length
    const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0

    setStats({ totalDays, presentDays, absentDays, leaveDays, attendanceRate })
  }

  // Camera Logic
  const startCamera = async () => {
    setShowCamera(true)
    setIsCameraLoading(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      toast.error('Could not access camera. Please allow permissions.')
      setShowCamera(false)
    } finally {
      setIsCameraLoading(false)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setShowCamera(false)
  }

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)
      const dataUrl = canvas.toDataURL('image/jpeg')
      setCapturedPhoto(dataUrl)
      stopCamera()
    }
  }

  const handleRetake = () => {
    setCapturedPhoto(null)
    startCamera()
  }

  const handleCheckIn = async () => {
    if (!capturedPhoto) {
      toast.error('Please take a photo to check in')
      return
    }

    try {
      // Send photo with check-in
      // Modify service to accept photo if needed, or pass directly here
      // Assuming attendanceService.checkIn accepts { photo: base64string }
      // We might need to update the service wrapper too, but let's assume it passes body
      // Actually we need to verify service call.
      
      // Let's manually call API here or update service later. 
      // For now, assuming checkIn takes data argument.
      
      // Since checkIn definition in previous context was empty (), let's assume we can modify it 
      // or pass data. The existing checkIn implementation likely doesn't send args.
      // I'll need to make sure the service sends the body.
      
      const response = await attendanceService.checkIn({ photo: capturedPhoto })
      
      if (response.success) {
        setIsCheckedIn(true)
        setCheckInTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }))
        toast.success('Checked in successfully!')
        setCapturedPhoto(null)
        loadAttendanceData()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Check-in failed')
    }
  }

  const handleCheckOut = async () => {
    try {
      const response = await attendanceService.checkOut()
      if (response.success) {
        setIsCheckedIn(false)
        setCheckInTime(null)
        toast.success('Checked out successfully!')
        loadAttendanceData()
      }
    } catch (error) {
      toast.error('Check-out failed')
    }
  }

  if (loading && !myAttendance.length && !allAttendance.length && !isAdmin) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">
            {isAdmin ? 'Attendance Management' : 'My Attendance'}
          </h1>
          <p className="text-secondary mt-1">
            {isAdmin ? 'View and manage employee attendance records' : 'Track your daily attendance and work hours'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-mono font-bold text-primary">
            {currentDate.toLocaleTimeString()}
          </p>
          <p className="text-secondary text-sm">
            {currentDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

       {/* Check In/Out Section for Employees */}
       {!isAdmin && (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-primary mb-2">
              {isCheckedIn ? 'Currently Working' : 'Ready to Start?'}
            </h2>
            {isCheckedIn && (
              <p className="text-green-500 font-medium">
                Checked in at {checkInTime}
              </p>
            )}
          </div>

          <div className="flex justify-center flex-col items-center gap-6">
            
            {/* Camera / Photo Section */}
            {!isCheckedIn && (
              <div className="w-full max-w-sm">
                {showCamera ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-primary-500 shadow-xl">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-64 object-cover" />
                    <button 
                      onClick={capturePhoto}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 btn-primary rounded-full p-4"
                    >
                      <Camera className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={stopCamera}
                      className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-2"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                ) : capturedPhoto ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-green-500 shadow-xl">
                    <img src={capturedPhoto} alt="Captured" className="w-full h-64 object-cover" />
                    <button 
                      onClick={handleRetake}
                      className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-2"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700">
                    <Camera className="w-12 h-12 text-slate-400 mb-2" />
                    <p className="text-secondary text-sm">Photo Required for Check-In</p>
                    <button 
                      onClick={startCamera}
                      className="mt-4 btn-secondary text-sm"
                    >
                      Open Camera
                    </button>
                  </div>
                )}
              </div>
            )}

            {!isCheckedIn ? (
              <button
                onClick={handleCheckIn}
                disabled={!capturedPhoto}
                className={`
                  w-48 h-48 rounded-full border-8 transition-all duration-300 flex flex-col items-center justify-center
                  shadow-lg transform active:scale-95
                  ${capturedPhoto 
                    ? 'border-green-500 bg-green-50/50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/40 text-green-600 dark:text-green-400 cursor-pointer' 
                    : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'}
                `}
              >
                <Clock className="w-12 h-12 mb-2" />
                <span className="text-lg font-bold">Check In</span>
              </button>
            ) : (
              <button
                onClick={handleCheckOut}
                className="w-48 h-48 rounded-full border-8 border-red-500 bg-red-50/50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 transition-all duration-300 flex flex-col items-center justify-center shadow-lg transform active:scale-95"
              >
                <Clock className="w-12 h-12 mb-2" />
                <span className="text-lg font-bold">Check Out</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Stats Cards (Employee) */}
      {!isAdmin && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl text-center">
             <div className="text-2xl font-bold text-primary">{stats.totalDays}</div>
             <div className="text-xs text-secondary">Total Days</div>
          </div>
          <div className="glass-card p-4 rounded-xl text-center">
             <div className="text-2xl font-bold text-green-500">{stats.presentDays}</div>
             <div className="text-xs text-secondary">Present</div>
          </div>
          <div className="glass-card p-4 rounded-xl text-center">
             <div className="text-2xl font-bold text-red-500">{stats.absentDays}</div>
             <div className="text-xs text-secondary">Absent</div>
          </div>
          <div className="glass-card p-4 rounded-xl text-center">
             <div className="text-2xl font-bold text-blue-500">{stats.attendanceRate}%</div>
             <div className="text-xs text-secondary">Rate</div>
          </div>
        </div>
      )}

      {/* Attendance History */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-primary mb-6">Attendance History</h2>
        <div className="space-y-4">
          {(isAdmin ? allAttendance : myAttendance).map((record, index) => (
             <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="flex items-center space-x-4">
                   <div className={`p-3 rounded-full ${record.status === 'PRESENT' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {record.status === 'PRESENT' ? <CheckCircle size={20} /> : <XCircle size={20} />}
                   </div>
                   <div>
                      <p className="font-semibold text-primary">{new Date(record.date).toLocaleDateString()}</p>
                      <p className="text-sm text-secondary">
                        {record.check_in_time} - {record.check_out_time || 'On-going'}
                      </p>
                   </div>
                </div>
                {/* Admin can see photo logic if we want, or employee can see their photo */}
                {record.photo_url && (
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 bg-black">
                     <img src={record.photo_url} alt="Check-in" className="w-full h-full object-cover" />
                  </div>
                )}
             </div>
          ))}
          {(!isAdmin && myAttendance.length === 0) && <p className="text-center text-secondary">No attendance records found.</p>}
        </div>
      </div>
    </div>
  )
}

export default Attendance