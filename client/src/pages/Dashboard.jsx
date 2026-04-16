import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { candidates, exportConversationsJSON } from '../services/mockData';
import styles from './Dashboard.module.css';

const PRIORITY_COLORS = {
  high:   { bg: '#dcfce7', color: '#16a34a' },
  medium: { bg: '#fff7ed', color: '#ea580c' },
  low:    { bg: '#fee2e2', color: '#dc2626' },
};

const PRIORITY_LABELS = { high: 'גבוהה', medium: 'בינונית', low: 'נמוכה' };

export default function Dashboard() {
  const navigate = useNavigate();
  const [filter, setFilter]   = useState('all');
  const [showJSON, setShowJSON] = useState(false);
  const [copied, setCopied]   = useState(false);

  function handleExport() {
    setShowJSON((v) => !v);
    setCopied(false);
  }

  function handleCopy() {
    const json = JSON.stringify(exportConversationsJSON(), null, 2);
    navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const stats = useMemo(() => ({
    total:   candidates.length,
    above80: candidates.filter((c) => c.score > 80).length,
    mid:     candidates.filter((c) => c.score >= 50 && c.score <= 80).length,
    below50: candidates.filter((c) => c.score < 50).length,
  }), []);

  const filtered = useMemo(() => {
    let list = [...candidates];
    if (filter === 'above80') list = list.filter((c) => c.score > 80);
    else if (filter === 'above50') list = list.filter((c) => c.score >= 50);
    return list.sort((a, b) => b.score - a.score);
  }, [filter]);

  return (
    <div className={styles.page} dir="rtl">

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>לוח מועמדים</h1>
          <p className={styles.subtitle}>תוצאות סינון מוקדם ודירוג עדיפויות</p>
        </div>
        <button onClick={handleExport} style={exportBtn}>
          {showJSON ? 'הסתר JSON' : '⬇ יצוא JSON'}
        </button>
      </div>

      {showJSON && (
        <div style={jsonBox}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#7c3aed' }}>
              שיחות JSON — העתק ושלח ל-AI
            </span>
            <button onClick={handleCopy} style={copyBtn}>
              {copied ? '✓ הועתק!' : 'העתק'}
            </button>
          </div>
          <pre style={jsonPre}>
            {JSON.stringify(exportConversationsJSON(), null, 2)}
          </pre>
        </div>
      )}

      {/* Summary Cards */}
      <div className={styles.cards}>
        <StatCard label="סה״כ מועמדים" value={stats.total}   accent="#7c3aed" />
        <StatCard label="מעל 80%"      value={stats.above80} accent="#16a34a" />
        <StatCard label="50 – 80%"     value={stats.mid}     accent="#d4a017" />
        <StatCard label="מתחת ל-50%"  value={stats.below50} accent="#dc2626" />
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <FilterBtn active={filter === 'all'}     onClick={() => setFilter('all')}>הכל</FilterBtn>
        <FilterBtn active={filter === 'above80'} onClick={() => setFilter('above80')}>ציון &gt; 80</FilterBtn>
        <FilterBtn active={filter === 'above50'} onClick={() => setFilter('above50')}>ציון &gt; 50</FilterBtn>
      </div>

      {/* Table */}
      <div className={styles.tableWrap} dir="rtl">
        <table className={styles.table}>
          <thead>
            <tr>
              <th>שם מלא</th>
              <th>טלפון</th>
              <th>אימייל</th>
              <th>ציון</th>
              <th>עדיפות</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className={styles.row} onClick={() => navigate(`/candidate/${c.id}`)}>
                <td className={styles.name}>{c.fullName}</td>
                <td>{c.phone}</td>
                <td>{c.email}</td>
                <td><ScoreBar score={c.score} /></td>
                <td>
                  <span className={styles.badge} style={PRIORITY_COLORS[c.priority]}>
                    {PRIORITY_LABELS[c.priority] || c.priority}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className={styles.statCard} style={{ '--card-accent': accent }}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

function FilterBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
    >
      {children}
    </button>
  );
}

const exportBtn = {
  padding: '0.45rem 1rem',
  borderRadius: '8px',
  border: '1.5px solid #7c3aed',
  background: '#fff',
  color: '#7c3aed',
  fontWeight: 700,
  fontSize: '0.82rem',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const jsonBox = {
  background: '#1e1b2e',
  borderRadius: '12px',
  padding: '1rem 1.25rem',
  marginBottom: '1.5rem',
  border: '1px solid #3d3560',
};

const jsonPre = {
  margin: 0,
  color: '#c4b5fd',
  fontSize: '0.78rem',
  lineHeight: 1.6,
  overflowX: 'auto',
  maxHeight: '280px',
  overflowY: 'auto',
  fontFamily: 'ui-monospace, Consolas, monospace',
};

const copyBtn = {
  padding: '0.3rem 0.8rem',
  borderRadius: '6px',
  border: 'none',
  background: '#7c3aed',
  color: '#fff',
  fontWeight: 700,
  fontSize: '0.75rem',
  cursor: 'pointer',
};

function ScoreBar({ score }) {
  const color = score > 80 ? '#16a34a' : score >= 50 ? '#d4a017' : '#dc2626';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
      <div style={{ flex: 1, height: '5px', background: '#f3f0ff', borderRadius: '999px', minWidth: '80px' }}>
        <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: '999px', transition: 'width 0.3s' }} />
      </div>
      <span style={{ fontWeight: 700, color, fontSize: '0.88rem', minWidth: '36px' }}>{score}%</span>
    </div>
  );
}
