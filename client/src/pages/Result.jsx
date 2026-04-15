import { useLocation, Link } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { candidates } from '../services/mockData';

export default function Result() {
  const { state } = useLocation();
  const submissionId = state?.submissionId || '1';
  const result = candidates.find((c) => c.id === submissionId) || candidates[0];

  return (
    <div style={{ maxWidth: '680px', margin: '3rem auto', padding: '0 1rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Your Interview Results</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>Thank you for completing the interview process.</p>
      <ResultCard candidate={{ ...result, name: result.fullName }} />
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}
