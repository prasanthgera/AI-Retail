import { useRef, useState, useCallback, useEffect } from 'react'

export default function useCamera(constraints = { video: { facingMode: 'user' }, audio: false }){
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [isActive, setIsActive] = useState(false)
  const [error, setError] = useState(null)

  const startCamera = useCallback(async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setIsActive(true)
    } catch (err) {
      setError(err)
      setIsActive(false)
    }
  }, [constraints])

  const stopCamera = useCallback(() => {
    try {
      const stream = streamRef.current
      if (stream) {
        stream.getTracks().forEach(t => t.stop())
      }
    } catch (e) {
      // ignore
    }
    if (videoRef.current) videoRef.current.srcObject = null
    streamRef.current = null
    setIsActive(false)
  }, [])

  const capture = useCallback(() => {
    const video = videoRef.current
    if (!video) return null

    const width = video.videoWidth || 640
    const height = video.videoHeight || 480
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, width, height)
    const dataUrl = canvas.toDataURL('image/png')
    return dataUrl
  }, [])

  useEffect(() => {
    return () => {
      // cleanup on unmount
      try { if (streamRef.current) streamRef.current.getTracks().forEach(t=>t.stop()) } catch(e){}
    }
  }, [])

  return { videoRef, startCamera, stopCamera, capture, isActive, error }
}
