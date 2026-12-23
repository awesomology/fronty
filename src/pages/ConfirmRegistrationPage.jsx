// ConfirmRegistrationPage.jsx
import { Link } from 'react-router-dom';
import styles from '../styles/ConfirmRegistrationPage.module.css';
import { useTitle } from '../hooks/title';

function ConfirmRegistrationPage() {
  useTitle("Check your email");

  return (
    <div className={styles.body}>
      <div className={styles.card}>
        <div className={styles.iconCircle}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>
        <h1>Check your inbox</h1>
        <p>We sent a verification link to your email address. Click the link to activate your account.</p>
        <div className={styles.hint}>
          <span>Don't see it in your inbox?</span>
          <span>Check the spam folder.</span>
        </div>
      </div>
    </div>
  );
}

export default ConfirmRegistrationPage