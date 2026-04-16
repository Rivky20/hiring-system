export const candidates = [
  {
    id: '1',
    fullName: 'Alice Cohen',
    phone: '+972-52-111-2233',
    email: 'alice.cohen@email.com',
    score: 91,
    priority: 'high',
    position: 'מפתחת ממשק משתמש',
    date: '2026-04-10',
    aiSummary:
      'אליס היא מועמדת בעלת מוטיבציה גבוהה וכישורים טכניים חזקים. היא הפגינה כישורי תקשורת מצוינים והבנה עמוקה של טכנולוגיות ממשק משתמש. תשובותיה היו מובנות, ברורות, והראו ניסיון בפתרון בעיות בעולם האמיתי.',
    strengths: [
      'כישורי React ו-JavaScript חזקים',
      'תקשורת ברורה ובטוחה',
      'גישה יוזמת ולמידה עצמאית',
      'הבנה מוצקה של עקרונות UI/UX',
    ],
    weaknesses: [
      'ניסיון מוגבל בצד השרת',
      'ציינה קושי בתיאום עם צוותים גדולים',
    ],
    parameters: [
      { label: 'תקשורת', value: 'High' },
      { label: 'מוטיבציה', value: 'High' },
      { label: 'כישורים טכניים', value: 'High' },
      { label: 'ניסיון', value: 'Medium' },
      { label: 'התאמה תרבותית', value: 'High' },
    ],
    qa: [
      { question: 'ספר לנו על הרקע המקצועי שלך.', answer: 'יש לי 4 שנות ניסיון בבניית אפליקציות ווב עם React ו-TypeScript. עבדתי בעבר בסטארטאפ פינטק שבו הובלתי את צוות הפרונטאנד.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'החוזקה הגדולה שלי היא ארכיטקטורת קומפוננטות React ואופטימיזציה של ביצועים. אני נהנית לפרק ממשקים מורכבים לקומפוננטות נקיות וניתנות לשימוש חוזר.' },
      { question: 'תאר פרויקט מאתגר שעבדת עליו.', answer: 'בניתי דשבורד בזמן אמת לנתוני מסחר באמצעות WebSockets. החלק הקשה ביותר היה ניהול עדכוני state מבלי לגרום לצווארי בקבוק של רינדור מחדש.' },
      { question: 'כיצד את מתמודדת עם לחץ זמנים?', answer: 'אני מתעדפת משימות, מדווחת על חסמים מוקדם ומתמקדת בהספקת הפונקציונליות הליבה תחילה. למדתי לתכנן את העבודה בצורה ריאלית.' },
      { question: 'איפה את רואה את עצמך בעוד 3 שנים?', answer: 'אני רואה את עצמי כמהנדסת פרונטאנד בכירה או מובילה, מאמנת אחרים ותורמת להחלטות ארכיטקטוניות.' },
    ],
  },
  {
    id: '2',
    fullName: 'Ben Levi',
    phone: '+972-54-222-3344',
    email: 'ben.levi@email.com',
    score: 74,
    priority: 'medium',
    position: 'מפתח צד שרת',
    date: '2026-04-11',
    aiSummary:
      'לבן יש ניסיון מוצק בצד השרת והוא שולט בבסיסי נתונים וממשקי API. התקשורת שלו הייתה סבירה אך התשובות חסרו עומק לעיתים. הוא מראה פוטנציאל אך זקוק לביטחון רב יותר בהסברת פתרון בעיות.',
    strengths: [
      'ידע טוב ב-Node.js ו-PostgreSQL',
      'היכרות עם עיצוב REST API',
      'רגוע תחת לחץ',
    ],
    weaknesses: [
      'תשובות היו לעיתים מעורפלות',
      'ניסיון מוגבל בתשתית ענן',
      'יכול לשפר חשיבת תכנון מערכות',
    ],
    parameters: [
      { label: 'תקשורת', value: 'Medium' },
      { label: 'מוטיבציה', value: 'Medium' },
      { label: 'כישורים טכניים', value: 'High' },
      { label: 'ניסיון', value: 'Medium' },
      { label: 'התאמה תרבותית', value: 'Medium' },
    ],
    qa: [
      { question: 'ספר לנו על הרקע המקצועי שלך.', answer: 'עבדתי כמפתח צד שרת במשך 3 שנים, בעיקר עם Node.js, Express ו-PostgreSQL.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'תכנון בסיסי נתונים ואופטימיזציה של שאילתות. אני נהנה לעבוד על מערכות קריטיות לביצועים.' },
      { question: 'תאר פרויקט מאתגר שעבדת עליו.', answer: 'בניתי בקאנד SaaS רב-דייר עם לוגיקת הרשאות מורכבת. זה דרש תכנון קפדני של סכמת ה-DB.' },
      { question: 'כיצד אתה מתמודד עם לחץ זמנים?', answer: 'אני מנסה להישאר ממוקד ולחלק את העבודה לחלקים קטנים. לפעמים זה מלחיץ אבל אני מסתדר.' },
      { question: 'איפה אתה רואה את עצמך בעוד 3 שנים?', answer: 'מקווה להיות בתפקיד צד שרת בכיר, אולי לעבור לכיוון DevOps או הנדסת פלטפורמה.' },
    ],
  },
  {
    id: '3',
    fullName: 'Dana Shapiro',
    phone: '+972-50-333-4455',
    email: 'dana.shapiro@email.com',
    score: 95,
    priority: 'high',
    position: 'מפתחת פולסטאק',
    date: '2026-04-12',
    aiSummary:
      'דנה היא מועמדת יוצאת דופן עם תקשורת מצטיינת, ידע טכני רחב והתלהבות אמיתית. היא נתנה תשובות מובנות ומחושבות והפגינה פוטנציאל מנהיגות. מומלצת מאוד לשקילה מיידית.',
    strengths: [
      'ידע פולסטאק מצוין (React + Node)',
      'תקשורת והבעה יוצאות דופן',
      'ניסיון מנהיגות בתפקידים קודמים',
      'חשיבת פתרון בעיות חזקה',
      'מוטיבציה גבוהה ומוכוונת מטרה',
    ],
    weaknesses: [
      'עשויה להיות מוסמכת מדי לתפקידים זוטרים',
    ],
    parameters: [
      { label: 'תקשורת', value: 'High' },
      { label: 'מוטיבציה', value: 'High' },
      { label: 'כישורים טכניים', value: 'High' },
      { label: 'ניסיון', value: 'High' },
      { label: 'התאמה תרבותית', value: 'High' },
    ],
    qa: [
      { question: 'ספרי לנו על הרקע המקצועי שלך.', answer: 'יש לי 5 שנות ניסיון בפיתוח פולסטאק, הובלת צוותים קטנים בשתי חברות מוצר. אני מתמחה ב-React בפרונטאנד וב-Node/Express בבקאנד.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'תכנון מערכות ותרגום דרישות עסקיות לארכיטקטורה נקייה וניתנת להרחבה.' },
      { question: 'תארי פרויקט מאתגר שעבדת עליו.', answer: 'תכננתי כלי שיתוף פעולה בזמן אמת מאפס. הטיפול בפתרון קונפליקטים במסמכים משותפים היה האתגר הטכני הקשה ביותר שנתקלתי בו.' },
      { question: 'כיצד את מתמודדת עם לחץ זמנים?', answer: 'אני מתכננת מראש ותמיד מדגישה סיכונים מוקדם. אני מאמינה בהבטחה פחות ומסירה יותר.' },
      { question: 'איפה את רואה את עצמך בעוד 3 שנים?', answer: 'מובילה צוות הנדסה או עובדת כמהנדסת ראשית שמעצבת כיוון מוצר וטכנולוגיה.' },
    ],
  },
  {
    id: '4',
    fullName: 'Eyal Mizrahi',
    phone: '+972-53-444-5566',
    email: 'eyal.mizrahi@email.com',
    score: 58,
    priority: 'medium',
    position: 'מהנדס DevOps',
    date: '2026-04-13',
    aiSummary:
      'לאייל יש ידע בסיסי ב-DevOps והוא להוט לגדול. תשובותיו הראו התלהבות אך חסרו עומק טכני. יפיק תועלת מניסיון מעשי נוסף עם ענן וצינורות CI/CD לפני שייקח על עצמו תפקיד בכיר.',
    strengths: [
      'נלהב ורוצה ללמוד',
      'ידע בסיסי ב-Docker ו-Linux',
      'גישה טובה ושחקן צוות',
    ],
    weaknesses: [
      'ניסיון מוגבל בענן (AWS/GCP)',
      'חלש בתכנון צינורות CI/CD',
      'חסר עומק ב-Infrastructure as Code',
    ],
    parameters: [
      { label: 'תקשורת', value: 'Medium' },
      { label: 'מוטיבציה', value: 'High' },
      { label: 'כישורים טכניים', value: 'Low' },
      { label: 'ניסיון', value: 'Low' },
      { label: 'התאמה תרבותית', value: 'Medium' },
    ],
    qa: [
      { question: 'ספר לנו על הרקע המקצועי שלך.', answer: 'יש לי 1.5 שנות ניסיון כ-DevOps זוטר, בעיקר ניהול פריסות וכתיבת סקריפטים ב-bash.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'ניהול Linux ובסיסי Docker. אני נוח עם שורת הפקודה.' },
      { question: 'תאר פרויקט מאתגר שעבדת עליו.', answer: 'הקמת צינור CI בסיסי עם GitHub Actions הייתה חדשה לי ולקחה זמן להסתדר.' },
      { question: 'כיצד אתה מתמודד עם לחץ זמנים?', answer: 'אני מבקש עזרה כשאני תקוע ומנסה להישאר רגוע. לפעמים אני עובד שעות נוספות כדי להדביק.' },
      { question: 'איפה אתה רואה את עצמך בעוד 3 שנים?', answer: 'אני רוצה להיות מהנדס DevOps ברמת ביניים עם כישורי ענן מוצקים.' },
    ],
  },
  {
    id: '5',
    fullName: 'Noa Ben-David',
    phone: '+972-52-555-6677',
    email: 'noa.bendavid@email.com',
    score: 83,
    priority: 'high',
    position: 'מנהלת מוצר',
    date: '2026-04-13',
    aiSummary:
      'נועה היא מועמדת מוצר חזקה עם חשיבה אסטרטגית ברורה ותקשורת מצוינת עם בעלי עניין. היא הפגינה חשיבה המכוונת למשתמש וניסיון מוצק בסביבות אג\'ייל. מועמדת אמינה ומקיפה.',
    strengths: [
      'חשיבה אסטרטגית ותכנון מפת דרכים',
      'תקשורת חזקה עם בעלי עניין',
      'חשיבת מוצר ממוקדת משתמש',
      'ניסיון ב-Agile ו-Scrum',
    ],
    weaknesses: [
      'עומק טכני מוגבל',
      'יכולה לשפר קבלת החלטות מבוססת נתונים',
    ],
    parameters: [
      { label: 'תקשורת', value: 'High' },
      { label: 'מוטיבציה', value: 'High' },
      { label: 'כישורים טכניים', value: 'Low' },
      { label: 'ניסיון', value: 'High' },
      { label: 'התאמה תרבותית', value: 'High' },
    ],
    qa: [
      { question: 'ספרי לנו על הרקע המקצועי שלך.', answer: 'יש לי 4 שנים בניהול מוצר בחברות SaaS B2B. ניהלתי מחזורי מוצר מלאים מגילוי עד השקה.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'אני לא טכנית לעומק אבל יכולה לקרוא שאילתות SQL ולעבוד בצמידות עם מהנדסים. אני גשר טוב בין עסקים לטכנולוגיה.' },
      { question: 'תארי פרויקט מאתגר שעבדת עליו.', answer: 'השקת תהליך onboarding חדש שהפחית נטישה ב-20%. דרש שיתוף פעולה נרחב עם עיצוב, הנדסה והצלחת לקוחות.' },
      { question: 'כיצד את מתמודדת עם לחץ זמנים?', answer: 'אני מצמצמת היקף באגרסיביות, מיישרת קו עם הצוות על עדיפויות, וקוצצת היקף לפי הצורך מבלי לפגוע בערך הליבה.' },
      { question: 'איפה את רואה את עצמך בעוד 3 שנים?', answer: 'ראש מוצר בסטארטאפ בשלב צמיחה או מנהל מוצר בחברה גדולה יותר.' },
    ],
  },
  {
    id: '6',
    fullName: 'Ron Peretz',
    phone: '+972-54-666-7788',
    email: 'ron.peretz@email.com',
    score: 37,
    priority: 'low',
    position: 'מפתח ממשק משתמש',
    date: '2026-04-14',
    aiSummary:
      'רון נמצא בשלב מוקדם של הקריירה שלו וחסר לו הניסיון הדרוש לתפקיד זה. תשובותיו היו קצרות והוא התקשה בשאלות טכניות. לא מומלץ לתפקיד זה בשלב זה, אך ניתן לשקול מחדש בעוד 1–2 שנים.',
    strengths: [
      'מראה עניין אמיתי בלמידה',
      'מכיר HTML/CSS בסיסי',
    ],
    weaknesses: [
      'ניסיון מוגבל מאוד ב-React',
      'התקשה בשאלות טכניות',
      'זקוק למנטורינג משמעותי',
      'התקשורת דורשת שיפור',
    ],
    parameters: [
      { label: 'תקשורת', value: 'Low' },
      { label: 'מוטיבציה', value: 'Medium' },
      { label: 'כישורים טכניים', value: 'Low' },
      { label: 'ניסיון', value: 'Low' },
      { label: 'התאמה תרבותית', value: 'Medium' },
    ],
    qa: [
      { question: 'ספר לנו על הרקע המקצועי שלך.', answer: 'סיימתי בוטקמפ לפני 3 חודשים. בניתי כמה פרויקטים במהלך הקורס.' },
      { question: 'מהי החוזקה הטכנית הגדולה ביותר שלך?', answer: 'HTML ו-CSS. אני עדיין לומד React.' },
      { question: 'תאר פרויקט מאתגר שעבדת עליו.', answer: 'אפליקציית to-do עם React. התקשתי עם ניהול state.' },
      { question: 'כיצד אתה מתמודד עם לחץ זמנים?', answer: 'אני עושה את המיטב. קשה לפעמים.' },
      { question: 'איפה אתה רואה את עצמך בעוד 3 שנים?', answer: 'כמפתח עם עבודה.' },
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
  { id: 1, text: 'ספר לנו קצת על עצמך ועל הרקע המקצועי שלך.' },
  { id: 2, text: 'מהי החוזקה הטכנית הגדולה ביותר שלך, ותוכל לתת דוגמה לשימוש בה?' },
  { id: 3, text: 'תאר מצב מאתגר בעבודה וכיצד התמודדת איתו.' },
  { id: 4, text: 'מדוע אתה מעוניין בתפקיד זה, ומה הופך אותך למתאים במיוחד?' },
];
