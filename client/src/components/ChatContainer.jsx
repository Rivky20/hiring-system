const MOCK_CONVERSATION = {
  candidateName: 'John Doe',
  phone: '+972-50-000-0000',
  email: 'john.doe@email.com',
  position: 'Frontend Developer',
  answers: [
    { question: 'Tell us about your background.', answer: 'I have 3 years of experience in React development.' },
    { question: 'What is your biggest strength?', answer: 'Problem solving and clean code practices.' },
    { question: 'Why do you want this role?', answer: 'I am passionate about building great user experiences.' },
  ],
};

export default function ChatContainer({ onConversationEnd }) {
  return (
    <div style={{
      border: '2px dashed #a78bfa',
      borderRadius: '16px',
      padding: '3rem 2rem',
      textAlign: 'center',
      background: '#faf8ff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem',
    }}>
      <p style={{ color: '#7c3aed', fontWeight: 700, fontSize: '1.1rem', margin: 0 }}>
        💬 Chat will be here
      </p>

      <button
        onClick={() => onConversationEnd(MOCK_CONVERSATION)}
        style={{
          padding: '0.55rem 1.4rem',
          borderRadius: '999px',
          border: 'none',
          background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '0.875rem',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(124,58,237,0.3)',
        }}
      >
        Simulate Chat End
      </button>
    </div>
  );
}
