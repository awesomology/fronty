// src/pages/VerifyEmailPage.jsx

import { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useTitle } from '../hooks/title';

import styles from '../styles/VerifyEmailPage.module.css';
import LoadingOverlay from '../ui/LoadingOverlay';

function VerifyEmailPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [resendToken, setResendToken] = useState(false);
  const [feedBack, setFeedBack] = useState("");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("")

  useTitle("Verify Your Email")

  useEffect(() => {
    const handlePageLoad = async () => {
      setError("")
      try {
        const response = await api.post('/verify-email/', { token });
        if (response.status === 200) {
          setLoading(false);
          setSuccess(true);
          setTimeout(() => navigate('/login'), 5000)
        }
      } catch (err) {
        const serverError = err.response?.data?.error;
        const serverMessage = err.response?.data?.message;

        let userMessage;
        let userError = 'Verification failed';
        if (serverError) userError = serverError;
        if (serverMessage) userMessage = serverMessage;

        setFeedBack(userMessage);
        setError(userError);
      } finally {
        setLoading(false);
      }
    }
    handlePageLoad();
  }, [token])

  const handleResend = async () => {
    setLoading(true);
    setError("")
    setFeedBack("")

    if (!email || !email.includes('@') || !email.includes('.')) {
        setError("Enter a valid email address.");
        setLoading(false);
        return;
    }
    try {
      const response = await api.post('/resend-email/', { email });
      if (response.data.message?.includes("resent")) setFeedBack(response.data.message);
      else if (response.data.message?.includes("exist")) setFeedBack(response.data.message);
    } catch (err) {
      const serverError = err.response?.data?.message;

      let userMessage;
      if (serverError?.toLowerCase().includes('verified')) userMessage = "Your account has already been verified.";
      else if (serverError) userMessage = serverError;
      setFeedBack(userMessage);
      if (!feedBack) setError("Make sure you're connected.")
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (error) setError("");
      else if (feedBack) setFeedBack("");
    }, 5000);

    return () => clearTimeout(timer);
  })

  return (
    <div className={styles.body}>
      {loading && (
        <LoadingOverlay />
      )}
      {loading ? (<h1>Checking...</h1>) : success ? (
        <div className={`${styles.successMessage} ${styles.card}`}>
          <h1>Congratulations!</h1>
          <p>You have successfully verified your email address. You will be automatically redirected to the login page.</p>
          <small>If you don't get redirected, click the button below.</small><br />
          <Link to={'/login'}>Login</Link>
        </div>
      ) : resendToken ? (
        <div className={`${styles.resendCard} ${styles.card}`}>
            <h2>Resend verification email</h2>
            <p>Enter the email address you registered with, and we'll send you a new verification link.</p>
            <div className={styles.inputGroup}>
                <label>Email address</label>
                <input
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="you@example.com" 
                />
            </div>
            <button className={styles.resendBtn} onClick={handleResend} type="button">
                Send Verification Email
            </button>
            {(feedBack || error) && (
                <p className={feedBack ? styles.success : styles.error}>{feedBack || error}</p>
            )}
            <button 
                className={styles.backBtn} 
                onClick={() => { setResendToken(false); setError(""); scrollTo(0, 0) }}
                type="button"
            >
                ← Back
            </button>
        </div>
      ) : (
        <div className={`${styles.errorMessage} ${styles.card}`}>
          <h1>Failed to verify email.</h1>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.mailApp}>
            <div className={styles.head}>
              <span>
                <svg
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1={1} y1={4} x2={15} y2={4}></line>
                  <line x1={1} y1={14} x2={15} y2={14}></line>
                  <line x1={1} y1={4} x2={1} y2={14}></line>
                  <line x1={1} y1={4} x2={7.5} y2={10}></line>
                  <line x1={15} y1={4} x2={15} y2={14}></line>
                  <line x1={15} y1={4} x2={7.5} y2={10}></line>
                </svg>
              </span>
            </div>
            <div className={styles.content}>
              <div className={styles.top}>
                <div>
                  <span>{"<"}</span>
                  <h3>Gordon's Ledger</h3>
                </div>
                <div>
                  <span>↪</span>
                </div>
              </div>
              <div className={styles.bottom}>
                <p>
                  Go to your email app and click this link to verify your email. <span>https://gordonsledger.com/verify-email?token=fa98dyfhkqrie7falukb</span>
                  <svg
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <line x1={1} y1={1} x2={7} y2={13} />
                    <line x1={1} y1={1} x2={16} y2={4} />
                    <line x1={7} y1={13} x2={8} y2={6} />
                    <line x1={16} y1={4} x2={8} y2={6} />
                  </svg>
                </p>
              </div>
            </div>
          </div>
          <div className={styles.bobsyouruncle}>
            <p>Click to resend token.</p>
            <button type='button' onClick={() => {setResendToken(true); setError(""); scrollTo(0, 0)}}>Resend</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default VerifyEmailPage
// http://localhost:5173/verify-email?token={token_obj.token}
// http://localhost:5173/verify-email?token=180u42u3rio3qhap902