import { useSignToSpeech } from '../hooks/useSignToSpeech'

export function SignToSpeechPanel() {
  const { videoRef, overlayRef, status, recognizedText, error } = useSignToSpeech()

  return (
    <div className="panel-grid">
      <div className="camera-stack">
        <video ref={videoRef} muted playsInline autoPlay aria-label="Webcam preview" />
        <canvas ref={overlayRef} aria-hidden="true" />
      </div>
      <div>
        <h2>Deaf → Hearing</h2>
        <p>{status}</p>
        <p>
          <strong>Recognized:</strong> {recognizedText || 'No confident gesture yet'}
        </p>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  )
}
