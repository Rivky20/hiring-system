import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TextQuestions from '../components/TextQuestions';

const QUESTIONS = [
  { id: 1, text: 'Tell us about your professional background.' },
  { id: 2, text: 'What is your biggest technical strength?' },
  { id: 3, text: 'Describe a challenging project you worked on and how you overcame it.' },
  { id: 4, text: 'How do you handle tight deadlines and pressure?' },
  { id: 5, text: 'Where do you see yourself professionally in 3 years?' },
];

export default function Questionnaire() {
  const navigate = useNavigate();
  const [info, setInfo] = useState({ name: '', email: '', position: '' });
  const [step, setStep] = useState('info');

  function handleAnswers(answers) {
    const submission = { id: Date.now().toString(), ...info, answers };
    navigate('/voice', { state: { submissionId: submission.id, candidateName: info.name } });
  }

  return (
    <div style={{ maxWidth: '680px', margin: '3rem auto', padding: '0 1rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Interview Questionnaire</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>Please answer all questions honestly.</p>

      {step === 'info' && (
        <form
          onSubmit={(e) => { e.preventDefault(); setStep('questions'); }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <Field label="Full Name" value={info.name} onChange={(v) => setInfo((p) => ({ ...p, name: v }))} required />
          <Field label="Email" type="email" value={info.email} onChange={(v) => setInfo((p) => ({ ...p, email: v }))} required />
          <Field label="Position Applied For" value={info.position} onChange={(v) => setInfo((p) => ({ ...p, position: v }))} required />
          <button type="submit" style={{ alignSelf: 'flex-start', padding: '0.6rem 1.4rem' }}>Start</button>
        </form>
      )}

      {step === 'questions' && (
        <TextQuestions questions={QUESTIONS} onSubmit={handleAnswers} />
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', required }) {
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem' }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>
  );
}
