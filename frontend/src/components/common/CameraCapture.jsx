import React, { useState, useRef, useCallback } from 'react'
import { Camera, Upload, X, RotateCcw, Check } from 'lucide-react'
import toast from 'react-hot-toast'

const CameraCapture = ({ onCapture, onClose, isOpen }) => {
  const [stream, setStream] = useState(null)
  const [capturedImage, setCapturedImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [cameraError, setCameraError] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  const startCamera = useCallback(async () => {
    try {
      setIsLoading(true)
      setCameraError(null)
      
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      })
      
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error('Camera access error:', error)
      setCameraError('Unable to access camera. Please check permissions or use file upload.')
      toast.error('Camera access denied. You can upload a photo instead.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }, [stream])

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) {
      toast.error('Camera not ready. Please wait a moment and try again.')
      return
    }

    const video = videoRef.current
    const canvas = canvasRef.current
    
    // Check if video is ready
    if (video.readyState !== video.HAVE_ENOUGH_DATA) {
      toast.error('Video not ready. Please wait a moment.')
      return
    }

    const context = canvas.getContext('2d')

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Convert to image data URL
    const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8)
    
    if (imageDataUrl && imageDataUrl !== 'data:,') {
      setCapturedImage(imageDataUrl)
      stopCamera()
      toast.success('Photo captured! Please review and confirm.')
    } else {
      toast.error('Failed to capture photo. Please try again.')
    }
  }, [stopCamera])

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCapturedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    } else {
      toast.error('Please select a valid image file')
    }
  }

  const handleConfirm = () => {
    if (capturedImage) {
      onCapture(capturedImage)
      handleClose()
      toast.success('Photo captured successfully!')
    }
  }

  const handleRetake = () => {
    setCapturedImage(null)
    startCamera()
  }

  const handleClose = () => {
    stopCamera()
    setCapturedImage(null)
    setCameraError(null)
    onClose()
  }

  React.useEffect(() => {
    if (isOpen && !capturedImage) {
      startCamera()
    }
    
    return () => {
      stopCamera()
    }
  }, [isOpen, capturedImage, startCamera, stopCamera])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-primary">
            {capturedImage ? 'Confirm Photo' : 'Take Attendance Photo'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-secondary" />
          </button>
        </div>

        {capturedImage ? (
          // Preview captured image
          <div className="space-y-4">
            <div className="relative">
              <img
                src={capturedImage}
                alt="Captured"
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleRetake}
                className="flex-1 btn-secondary flex items-center justify-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake</span>
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 btn-primary flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Confirm</span>
              </button>
            </div>
          </div>
        ) : (
          // Camera view or upload options
          <div className="space-y-4">
            {cameraError ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
                <p className="text-secondary text-sm mb-4">{cameraError}</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary flex items-center space-x-2 mx-auto"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Photo</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden">
                  {isLoading ? (
                    <div className="h-64 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    </div>
                  ) : (
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-64 object-cover"
                    />
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={capturePhoto}
                    disabled={isLoading || !stream}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Photo</span>
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload</span>
                  </button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            )}
            
            <canvas ref={canvasRef} className="hidden" />
            
            <div className="text-center">
              <p className="text-xs text-muted">
                Photo is required for attendance verification
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CameraCapture