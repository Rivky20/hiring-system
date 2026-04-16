import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { candidates } from '../services/mockData';
import styles from './CandidateAnalysis.module.css';

const PARAM_COLORS = {
  High:   { bg: 'rgba(22,163,74,0.12)',  color: '#15803d' },
  Medium: { bg: 'rgba(212,160,23,0.14)', color: '#92600a' },
  Low:    { bg: 'rgba(220,38,38,0.1)',   color: '#b91c1c' },
};

const PRIORITY_COLORS = {
  high:   { bg: '#dcfce7', color: '#16a34a' },
  medium: { bg: '#fff7ed', color: '#ea580c' },
  low:    { bg: '#fee2e2', color: '#dc2626' },
};

const PRIORITY_LABELS = { high: 'גבוהה', medium: 'בינונית', low: 'נמוכה' };
const PARAM_VALUE_LABELS = { High: 'גבוה', Medium: 'בינוני', Low: 'נמוך' };

export default function CandidateAnalysis() {
  const { id } = useParams();
  const navigate = useNavigate();
  const candidate = candidates.find((c) => c.id === id);

  if (!candidate) {
    return (
      <div className={styles.page}>
        <p>מועמד לא נמצא.</p>
        <button onClick={() => navigate('/dashboard')}>← חזרה</button>
      </div>
    );
  }

  const { fullName, phone, email, position, score, priority, aiSummary, strengths, weaknesses, parameters, qa } = candidate;
  const scoreColor = score > 80 ? '#16a34a' : score >= 50 ? '#d4a017' : '#dc2626';

  return (
    <div className={styles.page} dir="rtl">

      <button className={styles.back} onClick={() => navigate('/dashboard')}>
        ← חזרה ללוח הבקרה
      </button>

      {/* Top: info + score */}
      <div className={styles.top}>
        {/* Info card */}
        <div className={styles.card}>
          <div className={styles.avatar}>{fullName.charAt(0)}</div>
          <div style={{ flex: 1 }}>
            <h2 className={styles.candidateName}>{fullName}</h2>
            <p className={styles.position}>{position}</p>
            <div className={styles.contacts}>
              <span>📞 {phone}</span>
              <span>✉️ {email}</span>
            </div>
          </div>
          <span className={styles.priorityBadge} style={PRIORITY_COLORS[priority]}>
            עדיפות {PRIORITY_LABELS[priority] || priority}
          </span>
        </div>

        {/* Score card */}
        <div className={styles.scoreCard}>
          <div className={styles.scoreCircle} style={{ borderColor: scoreColor }}>
            <span style={{ color: scoreColor }}>{score}</span>
            <small>/ 100</small>
          </div>
          <p className={styles.scoreLabel}>ציון התאמה</p>
        </div>
      </div>

      {/* AI Summary */}
      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>סיכום AI</h3>
        <p className={styles.summaryText}>{aiSummary}</p>

        <div className={styles.swGrid}>
          <div className={styles.swBox}>
            <h4 className={styles.swTitle} style={{ color: '#16a34a' }}>חוזקות</h4>
            <ul className={styles.swList}>
              {strengths.map((s, i) => (
                <li key={i} className={styles.swItem}>
                  <span className={styles.dot} style={{ background: '#16a34a' }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.swBox}>
            <h4 className={styles.swTitle} style={{ color: '#dc2626' }}>חולשות</h4>
            <ul className={styles.swList}>
              {weaknesses.map((w, i) => (
                <li key={i} className={styles.swItem}>
                  <span className={styles.dot} style={{ background: '#dc2626' }} />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Parameters */}
      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>פרמטרי הערכה</h3>
        <table className={styles.paramTable}>
          <tbody>
            {parameters.map((p) => (
              <tr key={p.label} className={styles.paramRow}>
                <td className={styles.paramLabel}>{p.label}</td>
                <td>
                  <span className={styles.paramBadge} style={PARAM_COLORS[p.value]}>
                    {PARAM_VALUE_LABELS[p.value] || p.value}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Q&A */}
      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>שאלות ותשובות</h3>
        <div className={styles.accordion}>
          {qa.map((item, i) => (
            <AccordionItem key={i} question={item.question} answer={item.answer} index={i + 1} />
          ))}
        </div>
      </div>

    </div>
  );
}

function AccordionItem({ question, answer, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.accordionItem}>
      <button
        className={`${styles.accordionHeader} ${open ? styles.accordionHeaderOpen : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>
          <span className={styles.qIndex}>Q{index}</span>
          {question}
        </span>
        <span className={styles.chevron} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>▾</span>
      </button>
      {open && <div className={styles.accordionBody}>{answer}</div>}
    </div>
  );
}
