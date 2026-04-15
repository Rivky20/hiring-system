const SUMMARIES = [
  'The candidate demonstrated strong communication skills and clear motivation. Answers were structured and showed genuine interest in the role.',
  'A solid candidate with relevant experience. Responses were thoughtful, though some answers lacked specific examples.',
  'The candidate showed enthusiasm and a good foundation. Some areas need further development but overall a promising profile.',
  'Impressive responses with concrete examples and a clear career vision. The candidate appears well-prepared and highly motivated.',
];

const STRENGTHS_POOL = [
  'Clear and confident communication',
  'Strong problem-solving mindset',
  'Relevant technical experience',
  'Highly motivated and goal-oriented',
  'Good self-awareness',
  'Structured and logical thinking',
  'Team player with leadership potential',
];

const WEAKNESSES_POOL = [
  'Could provide more concrete examples',
  'Limited experience in certain areas',
  'Answers were occasionally too brief',
  'Needs to develop deeper technical knowledge',
  'Could improve on long-term vision clarity',
];

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function calcPriority(score) {
  if (score >= 75) return 'high';
  if (score >= 50) return 'medium';
  return 'low';
}

export async function analyzeConversation(conversationData) {
  // Simulate network / AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 1800));

  const score    = Math.floor(Math.random() * 51) + 50; // 50–100
  const summary  = SUMMARIES[Math.floor(Math.random() * SUMMARIES.length)];
  const strengths  = pickRandom(STRENGTHS_POOL, 3);
  const weaknesses = pickRandom(WEAKNESSES_POOL, 2);
  const priority = calcPriority(score);

  return { summary, strengths, weaknesses, score, priority };
}
