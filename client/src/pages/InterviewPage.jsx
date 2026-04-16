import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import ChatInterview from '../components/ChatInterview';
import styles from './InterviewPage.module.css';

const LS_KEY = 'screenai_current_candidate';

export default function InterviewPage() {
  const [done, setDone] = useState(false);

  const candidateInfo = (() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || 'null'); }
    catch { return null; }
  })();

  if (!candidateInfo?.fullName) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={styles.page}>
      <AppHeader subtitle={`Welcome, ${candidateInfo.fullName}`} />

      <div className={styles.body}>
        {done ? (
          <div className={styles.doneCard}>
            <div className={styles.doneIcon}>✅</div>
            <h2 className={styles.doneTitle}>Thank you!</h2>
            <p className={styles.doneSub}>
              Your interview has been submitted successfully.<br />
              We'll review your answers and be in touch soon.
            </p>
          </div>
        ) : (
          <ChatInterview
            candidateInfo={candidateInfo}
            onConversationEnd={() => setDone(true)}
          />
        )}
      </div>
    </div>
  );
}
