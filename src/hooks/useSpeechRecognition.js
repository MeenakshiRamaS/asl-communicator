import { useCallback, useEffect, useRef, useState } from 'react'

export function useSpeechRecognition(lang = 'en-US') {
  const recognitionRef = useRef(null)
  const [transcript, setTranscript] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [error, setError] = useState('')

  const supported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)

  useEffect(() => {
    if (!supported) {
      return undefined
    }

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new Recognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = lang

    recognition.onresult = (event) => {
      const value = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
      setTranscript(value.trim())
      setError('')
    }

    recognition.onerror = (event) => {
      setError(event.error || 'Speech recognition error')
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [lang, supported])

  const start = useCallback(() => {
    if (!recognitionRef.current) {
      return
    }

    setError('')
    recognitionRef.current.start()
    setIsListening(true)
  }, [])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  const reset = useCallback(() => {
    setTranscript('')
  }, [])

  return {
    transcript,
    isListening,
    error,
    supported,
    start,
    stop,
    reset,
  }
}
