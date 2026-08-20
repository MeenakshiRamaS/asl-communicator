import { useEffect, useRef, useState } from 'react'
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'
import { classifyGesture } from '../utils/classifyGesture'

const MIN_CONFIDENCE = 0.7

export function useSignToSpeech() {
  const videoRef = useRef(null)
  const overlayRef = useRef(null)
  const frameRef = useRef(0)
  const spokenRef = useRef({ text: '', time: 0 })

  const [status, setStatus] = useState('Initializing webcam and hand tracking...')
  const [recognizedText, setRecognizedText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let stream
    let mounted = true
    let handLandmarker

    const drawLandmarks = (landmarksList) => {
      const video = videoRef.current
      const canvas = overlayRef.current
      if (!video || !canvas) {
        return
      }

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      const context = canvas.getContext('2d')
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.strokeStyle = '#22c55e'
      context.fillStyle = '#22c55e'
      context.lineWidth = 2

      for (const landmarks of landmarksList) {
        for (const point of landmarks) {
          context.beginPath()
          context.arc(point.x * canvas.width, point.y * canvas.height, 3, 0, Math.PI * 2)
          context.fill()
        }
      }
    }

    const speak = (text) => {
      const now = Date.now()
      if (spokenRef.current.text === text && now - spokenRef.current.time < 1200) {
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
      spokenRef.current = { text, time: now }
    }

    const detect = () => {
      if (!mounted || !videoRef.current || !handLandmarker) {
        return
      }

      if (videoRef.current.readyState >= 2) {
        const result = handLandmarker.detectForVideo(videoRef.current, performance.now())
        const hand = result.landmarks?.[0]

        drawLandmarks(result.landmarks || [])

        if (hand) {
          const classification = classifyGesture(hand)
          if (classification.label && classification.confidence >= MIN_CONFIDENCE) {
            setRecognizedText(classification.label)
            speak(classification.label)
          }
        }
      }

      frameRef.current = requestAnimationFrame(detect)
    }

    const init = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Webcam capture is not supported in this browser.')
        }

        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })

        if (!mounted || !videoRef.current) {
          return
        }

        videoRef.current.srcObject = stream
        await videoRef.current.play()

        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
        )

        handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          },
          runningMode: 'VIDEO',
          numHands: 2,
        })

        if (!mounted) {
          return
        }

        setStatus('Ready: show a hand sign to the camera.')
        frameRef.current = requestAnimationFrame(detect)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize sign recognition.')
        setStatus('Unavailable')
      }
    }

    init()

    return () => {
      mounted = false
      cancelAnimationFrame(frameRef.current)
      handLandmarker?.close()
      stream?.getTracks().forEach((track) => track.stop())
      window.speechSynthesis.cancel()
    }
  }, [])

  return {
    videoRef,
    overlayRef,
    status,
    recognizedText,
    error,
  }
}
