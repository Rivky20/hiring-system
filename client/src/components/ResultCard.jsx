export default function ResultCard({ candidate }) {
  const { name, position, score, voiceScore, voiceSentiment, answers } = candidate;

  const scoreColor = score >= 85 ? '#38a169' : score >= 65 ? '#d69e2e' : '#e53e3e';

  return (
    <div style={{ background: '#fff', borderRadius: '10px', padding: '2rem', boxShadow: '0 2px 12px rgba(0,0,0,0.1)', maxWidth: '640px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '0.25rem' }}>{name}</h2>
      <p style={{ color: '#718096', marginBottom: '1.5rem' }}>{position}</p>

      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <ScoreBadge label="Overall Score" value={`${score}%`} color={scoreColor} />
        <ScoreBadge label="Voice Score" value={`${voiceScore}%`} color="#3182ce" />
        <ScoreBadge label="Sentiment" value={voiceSentiment} color="#805ad5" capitalize />
      </div>

      <h3 style={{ marginBottom: '0.75rem' }}>Text Answers</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {answers.map((a, i) => (
          <div key={i} style={{ background: '#f7fafc', borderRadius: '6px', padding: '0.75rem 1rem' }}>
            <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Q: {a.question}</p>
            <p style={{ color: '#4a5568' }}>{a.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScoreBadge({ label, value, color, capitalize }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 700, color }}>
        {capitalize ? value.charAt(0).toUpperCase() + value.slice(1) : value}
      </div>
      <div style={{ fontSize: '0.8rem', color: '#718096' }}>{label}</div>
    </div>
  );
}
