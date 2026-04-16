const SUMMARIES = [
  'המועמד הפגין כישורי תקשורת חזקים ומוטיבציה ברורה. התשובות היו מובנות והראו עניין אמיתי בתפקיד.',
  'מועמד מוצק עם ניסיון רלוונטי. התגובות היו מחושבות, אם כי חלק מהתשובות חסרו דוגמאות ספציפיות.',
  'המועמד הראה התלהבות ובסיס טוב. חלק מהתחומים זקוקים לפיתוח נוסף אך בסך הכל פרופיל מבטיח.',
  'תגובות מרשימות עם דוגמאות קונקרטיות וחזון קריירה ברור. המועמד נראה מוכן היטב ובעל מוטיבציה גבוהה.',
];

const STRENGTHS_POOL = [
  'תקשורת ברורה ובטוחה',
  'חשיבת פתרון בעיות חזקה',
  'ניסיון טכני רלוונטי',
  'מוטיבציה גבוהה ומוכוון מטרה',
  'מודעות עצמית טובה',
  'חשיבה מובנית והגיונית',
  'שחקן צוות עם פוטנציאל מנהיגות',
];

const WEAKNESSES_POOL = [
  'יכול לספק דוגמאות קונקרטיות יותר',
  'ניסיון מוגבל בתחומים מסוימים',
  'תשובות היו לעיתים קצרות מדי',
  'צריך לפתח ידע טכני מעמיק יותר',
  'יכול לשפר בהירות חזון לטווח ארוך',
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
