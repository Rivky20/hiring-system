export const candidates = [
  {
    id: '1',
    fullName: 'Alice Cohen',
    phone: '+972-52-111-2233',
    email: 'alice.cohen@email.com',
    score: 91,
    priority: 'high',
    position: 'Frontend Developer',
    date: '2026-04-10',
    aiSummary:
      'Alice is a highly motivated and technically strong candidate. She demonstrated excellent communication skills and a deep understanding of frontend technologies. Her answers were structured, clear, and showed real-world problem-solving experience.',
    strengths: [
      'Strong React & JavaScript skills',
      'Clear and confident communication',
      'Proactive attitude and self-learning',
      'Solid understanding of UI/UX principles',
    ],
    weaknesses: [
      'Limited backend experience',
      'Mentioned difficulty with large team coordination',
    ],
    parameters: [
      { label: 'Communication', value: 'High' },
      { label: 'Motivation', value: 'High' },
      { label: 'Technical Skills', value: 'High' },
      { label: 'Experience', value: 'Medium' },
      { label: 'Cultural Fit', value: 'High' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I have 4 years of experience building web applications with React and TypeScript. I previously worked at a fintech startup where I led the frontend team.' },
      { question: 'What is your biggest technical strength?', answer: 'My biggest strength is React component architecture and performance optimization. I enjoy breaking down complex UIs into clean, reusable components.' },
      { question: 'Describe a challenging project you worked on.', answer: 'I built a real-time dashboard for trading data using WebSockets. The hardest part was managing state updates without causing re-render bottlenecks.' },
      { question: 'How do you handle tight deadlines?', answer: 'I prioritize tasks, communicate blockers early, and focus on delivering the core functionality first. I have learned to scope work realistically.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'I see myself as a senior or lead frontend engineer, mentoring others and contributing to architectural decisions.' },
    ],
  },
  {
    id: '2',
    fullName: 'Ben Levi',
    phone: '+972-54-222-3344',
    email: 'ben.levi@email.com',
    score: 74,
    priority: 'medium',
    position: 'Backend Developer',
    date: '2026-04-11',
    aiSummary:
      'Ben has solid backend experience and is comfortable with databases and APIs. His communication was decent but answers lacked depth at times. He shows potential but needs more confidence in problem-solving explanations.',
    strengths: [
      'Good knowledge of Node.js and PostgreSQL',
      'Familiar with REST API design',
      'Calm under pressure',
    ],
    weaknesses: [
      'Answers were sometimes vague',
      'Limited experience with cloud infrastructure',
      'Could improve on system design thinking',
    ],
    parameters: [
      { label: 'Communication', value: 'Medium' },
      { label: 'Motivation', value: 'Medium' },
      { label: 'Technical Skills', value: 'High' },
      { label: 'Experience', value: 'Medium' },
      { label: 'Cultural Fit', value: 'Medium' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I have been working as a backend developer for 3 years, mainly with Node.js, Express, and PostgreSQL.' },
      { question: 'What is your biggest technical strength?', answer: 'Database design and query optimization. I enjoy working on performance-critical systems.' },
      { question: 'Describe a challenging project you worked on.', answer: 'I built a multi-tenant SaaS backend with complex permission logic. It required careful DB schema planning.' },
      { question: 'How do you handle tight deadlines?', answer: 'I try to stay focused and break the work into smaller parts. Sometimes it gets stressful but I manage.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'Hopefully in a senior backend role, maybe moving toward DevOps or platform engineering.' },
    ],
  },
  {
    id: '3',
    fullName: 'Dana Shapiro',
    phone: '+972-50-333-4455',
    email: 'dana.shapiro@email.com',
    score: 95,
    priority: 'high',
    position: 'Full Stack Developer',
    date: '2026-04-12',
    aiSummary:
      'Dana is an exceptional candidate with outstanding communication, technical breadth, and genuine enthusiasm. She gave structured, thoughtful answers and demonstrated leadership potential. Highly recommended for immediate consideration.',
    strengths: [
      'Excellent full-stack knowledge (React + Node)',
      'Outstanding communication and articulation',
      'Leadership experience in past roles',
      'Strong problem-solving mindset',
      'Highly motivated and goal-oriented',
    ],
    weaknesses: [
      'May be overqualified for junior roles',
    ],
    parameters: [
      { label: 'Communication', value: 'High' },
      { label: 'Motivation', value: 'High' },
      { label: 'Technical Skills', value: 'High' },
      { label: 'Experience', value: 'High' },
      { label: 'Cultural Fit', value: 'High' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I have 5 years of full-stack development experience, leading small teams at two product companies. I specialize in React on the frontend and Node/Express on the backend.' },
      { question: 'What is your biggest technical strength?', answer: 'System design and translating business requirements into clean, scalable architecture.' },
      { question: 'Describe a challenging project you worked on.', answer: 'I architected a real-time collaboration tool from scratch. Handling conflict resolution in shared documents was the hardest technical challenge I have faced.' },
      { question: 'How do you handle tight deadlines?', answer: 'I plan well in advance and always flag risks early. I believe in under-promising and over-delivering.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'Leading an engineering team or working as a principal engineer shaping product and technical direction.' },
    ],
  },
  {
    id: '4',
    fullName: 'Eyal Mizrahi',
    phone: '+972-53-444-5566',
    email: 'eyal.mizrahi@email.com',
    score: 58,
    priority: 'medium',
    position: 'DevOps Engineer',
    date: '2026-04-13',
    aiSummary:
      'Eyal has foundational DevOps knowledge and is eager to grow. His answers showed enthusiasm but lacked technical depth. He would benefit from more hands-on experience with cloud and CI/CD pipelines before taking on a senior role.',
    strengths: [
      'Enthusiastic and eager to learn',
      'Basic knowledge of Docker and Linux',
      'Good attitude and team player',
    ],
    weaknesses: [
      'Limited cloud experience (AWS/GCP)',
      'Weak on CI/CD pipeline design',
      'Lacks depth in infrastructure-as-code',
    ],
    parameters: [
      { label: 'Communication', value: 'Medium' },
      { label: 'Motivation', value: 'High' },
      { label: 'Technical Skills', value: 'Low' },
      { label: 'Experience', value: 'Low' },
      { label: 'Cultural Fit', value: 'Medium' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I have 1.5 years of experience as a junior DevOps, mainly managing deployments and writing bash scripts.' },
      { question: 'What is your biggest technical strength?', answer: 'Linux administration and Docker basics. I am comfortable with the command line.' },
      { question: 'Describe a challenging project you worked on.', answer: 'Setting up a basic CI pipeline with GitHub Actions was new to me and took a while to get right.' },
      { question: 'How do you handle tight deadlines?', answer: 'I ask for help when I am stuck and try to stay calm. Sometimes I work extra hours to catch up.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'I want to become a mid-level DevOps engineer with solid cloud skills.' },
    ],
  },
  {
    id: '5',
    fullName: 'Noa Ben-David',
    phone: '+972-52-555-6677',
    email: 'noa.bendavid@email.com',
    score: 83,
    priority: 'high',
    position: 'Product Manager',
    date: '2026-04-13',
    aiSummary:
      'Noa is a strong product candidate with clear strategic thinking and excellent stakeholder communication. She demonstrated a user-first mindset and solid experience in agile environments. A reliable and well-rounded candidate.',
    strengths: [
      'Strategic thinking and roadmap planning',
      'Strong stakeholder communication',
      'User-centric product mindset',
      'Agile and Scrum experience',
    ],
    weaknesses: [
      'Limited technical depth',
      'Could improve on data-driven decision making',
    ],
    parameters: [
      { label: 'Communication', value: 'High' },
      { label: 'Motivation', value: 'High' },
      { label: 'Technical Skills', value: 'Low' },
      { label: 'Experience', value: 'High' },
      { label: 'Cultural Fit', value: 'High' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I have 4 years in product management at B2B SaaS companies. I have owned full product cycles from discovery to launch.' },
      { question: 'What is your biggest technical strength?', answer: 'I am not deeply technical but I can read SQL queries and work closely with engineers. I bridge business and tech well.' },
      { question: 'Describe a challenging project you worked on.', answer: 'Launching a new onboarding flow that reduced churn by 20%. It required heavy collaboration with design, engineering, and customer success.' },
      { question: 'How do you handle tight deadlines?', answer: 'I scope aggressively, align the team on priorities, and cut scope where needed without compromising core value.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'Head of Product at a growth-stage startup or Director of Product at a larger company.' },
    ],
  },
  {
    id: '6',
    fullName: 'Ron Peretz',
    phone: '+972-54-666-7788',
    email: 'ron.peretz@email.com',
    score: 37,
    priority: 'low',
    position: 'Frontend Developer',
    date: '2026-04-14',
    aiSummary:
      'Ron is at an early stage of his career and lacks the experience needed for this role. His answers were brief and he struggled with technical questions. Not recommended for this position at this time, but could be reconsidered in 1–2 years.',
    strengths: [
      'Shows genuine interest in learning',
      'Familiar with basic HTML/CSS',
    ],
    weaknesses: [
      'Very limited React experience',
      'Struggled with technical questions',
      'Needs significant mentorship',
      'Communication needs improvement',
    ],
    parameters: [
      { label: 'Communication', value: 'Low' },
      { label: 'Motivation', value: 'Medium' },
      { label: 'Technical Skills', value: 'Low' },
      { label: 'Experience', value: 'Low' },
      { label: 'Cultural Fit', value: 'Medium' },
    ],
    qa: [
      { question: 'Tell us about your professional background.', answer: 'I just finished a bootcamp 3 months ago. I built a few projects during the course.' },
      { question: 'What is your biggest technical strength?', answer: 'HTML and CSS. I am still learning React.' },
      { question: 'Describe a challenging project you worked on.', answer: 'A to-do app with React. I had trouble with state management.' },
      { question: 'How do you handle tight deadlines?', answer: 'I try my best. It is hard sometimes.' },
      { question: 'Where do you see yourself in 3 years?', answer: 'As a developer with a job.' },
    ],
  },
];

// ── localStorage persistence ──────────────────────────────────────────────

const LS_KEY = 'screenai_candidates';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage() {
  // Save only candidates that came from real interviews (have qa data)
  const real = candidates.filter((c) => c._fromInterview);
  localStorage.setItem(LS_KEY, JSON.stringify(real));
}

// Hydrate saved candidates on top of mock data at startup
loadFromStorage().forEach((c) => candidates.unshift(c));

export function addCandidate(candidate) {
  const entry = { ...candidate, _fromInterview: true };
  candidates.unshift(entry);
  saveToStorage();
}

// Returns full JSON ready to send to AI / export
export function exportConversationsJSON() {
  return candidates
    .filter((c) => c._fromInterview)
    .map(({ id, fullName, phone, email, date, score, priority, aiSummary, strengths, weaknesses, qa }) => ({
      id,
      fullName,
      phone,
      email,
      date,
      score,
      priority,
      aiSummary,
      strengths,
      weaknesses,
      qa,
    }));
}

export const interviewQuestions = [
  { id: 1, text: 'Tell us a bit about yourself and your professional background.' },
  { id: 2, text: 'What is your biggest technical strength, and can you give an example of how you used it?' },
  { id: 3, text: 'Describe a challenging situation at work and how you handled it.' },
  { id: 4, text: 'Why are you interested in this position, and what makes you a great fit?' },
];
