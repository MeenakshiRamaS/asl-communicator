import { useMemo, useState } from 'react'
import './App.css'
import { useSpeechRecognition } from './hooks/useSpeechRecognition'
import { parseToAslGloss } from './utils/aslGloss'
import { AvatarPlayer } from './components/AvatarPlayer'
import { SignToSpeechPanel } from './components/SignToSpeechPanel'

function App() {
  const [mode, setMode] = useState('speech-to-sign')
  const { transcript, supported, isListening, start, stop, reset, error } =
    useSpeechRecognition()

  const glossTokens = useMemo(() => parseToAslGloss(transcript), [transcript])

  return (
    <main className="app">
      <header>
        <h1>2-Way ASL Communicator</h1>
        <p>Browser-only prototype for hearing ↔ deaf real-time communication.</p>
      </header>

      <div className="mode-switch">
        <button
          type="button"
          className={mode === 'speech-to-sign' ? 'active' : ''}
          onClick={() => setMode('speech-to-sign')}
        >
          Hearing → Deaf
        </button>
        <button
          type="button"
          className={mode === 'sign-to-speech' ? 'active' : ''}
          onClick={() => setMode('sign-to-speech')}
        >
          Deaf → Hearing
        </button>
      </div>

      {mode === 'speech-to-sign' ? (
        <section className="panel-grid">
          <div>
            <h2>Hearing → Deaf</h2>
            <p>
              <strong>Speech status:</strong>{' '}
              {supported ? (isListening ? 'Listening...' : 'Idle') : 'Not supported'}
            </p>
            <div className="controls">
              <button type="button" onClick={start} disabled={!supported || isListening}>
                Start
              </button>
              <button type="button" onClick={stop} disabled={!supported || !isListening}>
                Stop
              </button>
              <button type="button" onClick={reset} disabled={!transcript}>
                Clear
              </button>
            </div>
            <p>
              <strong>Transcript:</strong> {transcript || 'Speak to begin transcription...'}
            </p>
            <p>
              <strong>ASL Gloss:</strong> {glossTokens.join(' ') || 'Awaiting parsed text...'}
            </p>
            {error && <p className="error">{error}</p>}
          </div>

          <AvatarPlayer glossTokens={glossTokens} />
        </section>
      ) : (
        <SignToSpeechPanel />
      )}
    </main>
  )
}

export default App
