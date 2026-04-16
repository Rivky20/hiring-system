import { useNavigate } from 'react-router-dom';
import styles from './AppHeader.module.css';

export default function AppHeader({ subtitle }) {
  const navigate = useNavigate();
  return (
    <header className={styles.header}>
      <span className={styles.brand}>ScreenAI</span>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <button className={styles.recruiterBtn} onClick={() => navigate('/dashboard')}>
        Recruiter Portal →
      </button>
    </header>
  );
}
