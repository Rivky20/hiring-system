import { useRecorder } from '../hooks/useRecorder';

export default function VoiceInterview({ onSubmit, loading }) {
  const { isRecording, audioBlob, audioUrl, error, start, stop, reset } = useRecorder();

  function handleSubmit() {
    if (audioBlob) onSubmit(audioBlob);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
      <p style={{ textAlign: 'center', color: '#555' }}>
        Record a short introduction — tell us about yourself, your motivation, and what makes you a great fit.
      </p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ display: 'flex', gap: '0.8rem' }}>
        {!isRecording && !audioBlob && (
          <button onClick={start} style={{ padding: '0.6rem 1.4rem', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Start Recording
          </button>
        )}
        {isRecording && (
          <button onClick={stop} style={{ padding: '0.6rem 1.4rem', background: '#dd6b20', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Stop Recording
          </button>
        )}
        {audioBlob && (
          <>
            <button onClick={reset} style={{ padding: '0.6rem 1.2rem', background: '#718096', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              Re-record
            </button>
            <button onClick={handleSubmit} disabled={loading} style={{ padding: '0.6rem 1.4rem', background: '#3182ce', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </>
        )}
      </div>

      {isRecording && (
        <p style={{ color: '#e53e3e', fontWeight: 600 }}>Recording...</p>
      )}

      {audioUrl && (
        <audio controls src={audioUrl} style={{ marginTop: '0.5rem' }} />
      )}
    </div>
  );
}
