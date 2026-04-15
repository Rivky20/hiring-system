import { useParams, Link } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { candidates } from '../services/mockData';

export default function CandidateDetails() {
  const { id } = useParams();
  const candidate = candidates.find((c) => c.id === id);

  if (!candidate) return <p style={{ textAlign: 'center', marginTop: '4rem' }}>Candidate not found.</p>;

  return (
    <div style={{ maxWidth: '700px', margin: '3rem auto', padding: '0 1rem' }}>
      <Link to="/dashboard" style={{ color: '#3182ce', display: 'inline-block', marginBottom: '1.5rem' }}>
        ← Back to Dashboard
      </Link>
      <h1 style={{ marginBottom: '0.5rem' }}>Candidate Details</h1>
      <ResultCard candidate={{ ...candidate, name: candidate.fullName }} />
    </div>
  );
}
