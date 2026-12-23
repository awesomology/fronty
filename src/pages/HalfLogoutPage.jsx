import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTitle } from '../hooks/title';
import styles from '../styles/HalfLogoutPage.module.css';

function HalfLogoutPage({ from }) {
  const { user, unlockApp, logout } = useAuth();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useTitle("Welcome back!🔒")

  const firstLetter = `${user?.first_name?.charAt(0)?.toUpperCase()}${user?.last_name?.charAt(0)?.toUpperCase()}` || '?';

  const handleUnlock = async (e) => {
    e.preventDefault();
    setError("");
    if (!pin) return setError("Please enter your pin.");
    setLoading(true);
    const result = await unlockApp(pin);
    if (!result.success) {
      const serverError = result.error;

      let userMessage = 'Login failed';
      if (serverError?.includes('throt')) userMessage = "Please wait for 20 seconds before trying again.";
      else if (serverError) userMessage = serverError;
      setError(userMessage);
    } else {
      const destination = from || '/dashboard';
      navigate(destination, { replace: true });
    }

    setLoading(false);
  }

  useEffect(() => {
    const timer = setTimeout(() => setError(""), 5000);

    return () => clearTimeout(timer);
  }, [error])

  return (
    <div className={styles.body}>
      <div className={styles.card}>
        <div className={styles.avatar}>{firstLetter}</div>
        <h2>Gordon's <span>Ledger</span></h2>
        <h1>Welcome back, {user?.first_name}</h1>
        <p className={styles.subtitle}>Enter your Account PIN to unlock.</p>
        
        <form onSubmit={handleUnlock} className={styles.form}>
          <input 
            type="password" 
            value={pin} 
            onChange={(e) => setPin(e.target.value)} 
            placeholder="Account PIN"
            maxLength={6}
            autoFocus
            autoComplete="off"
            inputMode="numeric"
          />
          {error && (<p className={styles.error}>{error}</p>)}
          <button type="submit" disabled={loading}>{loading ? "Unlocking..." : "Unlock"}</button>
        </form>

        <button onClick={logout} className={styles.switchBtn}>
          Not {user?.first_name}? <span>Switch account</span>
        </button>
      </div>
    </div>
  )
}

export default HalfLogoutPage