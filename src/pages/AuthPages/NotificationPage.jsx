import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import styles from '../../styles/NotificationPage.module.css';
import { useTitle } from '../../hooks/title';
import { useError } from '../../context/ErrorContext';
import Menu from '../../components/Menu';
import ThemeToggle from '../../components/ThemeToggle';

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)

export default function NotificationsPage() {
  const { getErrorMessage } = useError();
  const [notices, setNotices] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useTitle("Notifications")
  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await api.get('/notices/');
        setNotices(response.data.notices);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load notifications."))
      }
    };
    fetchNotices();
  }, []);

  const handleActionClick = (actionUrl) => {
    // e.stopPropagation(); // Prevents the banner's main onClick from firing
    if (actionUrl) {
      // Check if it's an external link or internal route
      if (actionUrl.startsWith('http')) {
        window.location.href = actionUrl;
      } else {
        navigate(actionUrl);
      }
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button onClick={() => navigate(-1)} className={styles.backBtn}><ArrowRight /></button>
          <h2>Notifications</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>

      <div className={styles.list}>
        {error ? (
          <p className={styles.error}>{error}</p>
        ) : notices.length === 0 ? (
          <p className={styles.empty}>You have no new notifications.</p>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className={`${styles.card} ${styles[notice.notice_type]}`}>
              <h2>{notice.title}</h2>
              <p>{notice.message}</p>
              {notice.action_text && notice.action_url && (
                <button className={styles.actionBtn} onClick={() => handleActionClick(notice.action_url)}>
                  {notice.action_text}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}