import { useState } from 'react';

export default function TextQuestions({ questions, onSubmit }) {
  const [answers, setAnswers] = useState(
    Object.fromEntries(questions.map((q) => [q.id, '']))
  );

  function handleChange(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = questions.map((q) => ({ questionId: q.id, answer: answers[q.id] }));
    onSubmit(payload);
  }

  const allAnswered = questions.every((q) => answers[q.id].trim().length > 0);

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {questions.map((q, i) => (
        <div key={q.id}>
          <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>
            {i + 1}. {q.text}
          </label>
          <textarea
            rows={3}
            value={answers[q.id]}
            onChange={(e) => handleChange(q.id, e.target.value)}
            placeholder="Your answer..."
            style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #ccc', resize: 'vertical' }}
          />
        </div>
      ))}
      <button type="submit" disabled={!allAnswered} style={{ alignSelf: 'flex-end', padding: '0.6rem 1.4rem' }}>
        Continue
      </button>
    </form>
  );
}
