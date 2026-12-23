import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import styles from '../styles/NoticeBanner.module.css';

export default function NoticeBanner() {
  const [notices, setNotices] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await api.get('/notices/');
        setNotices(response.data.notices.filter(notice => notice.on_dashboard));
      } catch (err) {
        console.error("Failed to fetch notices", err);
      }
    };
    fetchNotices();
  }, []);

  // Slide effect logic
  useEffect(() => {
    if (notices.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % notices.length);
    }, 6000); // Changes every 6 seconds

    return () => clearInterval(interval);
  }, [notices.length]);

  if (notices.length === 0) return null;

  const currentNotice = notices[currentIndex];

  const handleActionClick = (e) => {
    e.stopPropagation(); // Prevents the banner's main onClick from firing
    if (currentNotice.action_url) {
        // Check if it's an external link or internal route
        if (currentNotice.action_url.startsWith('http')) {
            window.location.href = currentNotice.action_url;
        } else {
            navigate(currentNotice.action_url);
        }
    }
  };

  return (
    <div className={styles.bannerContainer} onClick={() => navigate('/notifications')}>
      <div key={currentIndex} className={`${styles.banner} ${styles[currentNotice.notice_type]}`}>
        <div className={styles.content}>
          <h3>{currentNotice.title}</h3>
          <p>{currentNotice.message}</p>
          {/* Render the action button if it exists */}
          {currentNotice.action_text && currentNotice.action_url && (
             <button className={styles.actionBtn} onClick={handleActionClick}>
                {currentNotice.action_text}
             </button>
          )}
        </div>
        <span className={styles.arrow}>→</span>
      </div>
    </div>
  );
}