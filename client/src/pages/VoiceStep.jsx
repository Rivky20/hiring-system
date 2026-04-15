import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import VoiceInterview from '../components/VoiceInterview';

export default function VoiceStep() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const submissionId = state?.submissionId || '1';
  const candidateName = state?.candidateName || 'Candidate';
  const [loading, setLoading] = useState(false);

  async function handleVoiceSubmit(audioBlob) {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/result', { state: { submissionId } });
    }, 1000);
  }

  return (
    <div style={{ maxWidth: '600px', margin: '3rem auto', padding: '0 1rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Voice Interview</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>Hi {candidateName}, please record a 1–2 minute introduction.</p>
      <VoiceInterview onSubmit={handleVoiceSubmit} loading={loading} />
    </div>
  );
}
