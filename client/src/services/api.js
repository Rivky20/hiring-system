import { candidates } from './mockData';

const USE_MOCK = true; // flip to false when backend is ready

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function get(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  return res.json();
}

async function post(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function getQuestions() {
  if (USE_MOCK) return [
    { id: 1, text: 'Tell us about your professional background.' },
    { id: 2, text: 'What is your biggest technical strength?' },
    { id: 3, text: 'Describe a challenging project you worked on and how you overcame it.' },
    { id: 4, text: 'How do you handle tight deadlines and pressure?' },
    { id: 5, text: 'Where do you see yourself professionally in 3 years?' },
  ];
  return get('/questions');
}

export async function submitAnswers(payload) {
  if (USE_MOCK) return { id: Date.now().toString(), ...payload };
  return post('/submissions', payload);
}

export async function submitVoice(submissionId, audioBlob) {
  if (USE_MOCK) return { transcript: 'Mock transcript of voice interview.', score: 80 };
  const form = new FormData();
  form.append('audio', audioBlob, 'recording.webm');
  form.append('submissionId', submissionId);
  const res = await fetch(`${BASE_URL}/voice`, { method: 'POST', body: form });
  return res.json();
}

export async function getCandidates() {
  if (USE_MOCK) return candidates;
  return get('/candidates');
}

export async function getCandidate(id) {
  if (USE_MOCK) return candidates.find((c) => c.id === id) || null;
  return get(`/candidates/${id}`);
}
