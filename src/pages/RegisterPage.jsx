import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTitle } from '../hooks/title';

import styles from '../styles/RegisterPage.module.css'
import LoadingOverlay from '../ui/LoadingOverlay';

const EyeOpen = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const EyeOff = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
)

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  // const [email, setEmail] = useState("")
  // const [firstName, setFirstName] = useState("")
  // const [lastName, setLastName] = useState("")
  // const [phone, setPhone] = useState("")
  // const [accountPin, setAccountPin] = useState("")
  // const [transactionPin, setTransactionPin] = useState("")
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    account_pin: '',
    transaction_pin: '',
  });
  const [showAccountPin, setShowAccountPin] = useState(false);
  const [showTransactionPin, setShowTransactionPin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useTitle("Register")

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    setLoading(true);
    
    try {
      const response = await register(formData);
      if (response.success) {
        navigate('/confirm-registration');
      } else {
        setError(response.error || "Please fill all fields with appropriate information and try again.");
      }
    } catch (err) {
      setError(err.response.error || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);
  return (
    <>
      {loading && (
        <LoadingOverlay />
      )}
      <div className={styles.backDrop}></div>
      <div className={styles.body}>
        <div className={styles.container}>
          <div>
            <h2>Gordon's <span>Ledger</span></h2>
            <p className={styles.subtitle}>Create a free savings account in minutes.</p>
          </div>
          {error && (<p className={styles.errorField}>{error}</p>)}
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>First Name</label>
                <input autoComplete="off" type="text" name="first_name" value={formData.first_name} onChange={handleChange} placeholder='Enter your first name...' />
              </div>
              <div className={styles.inputGroup}>
                <label>Last Name</label>
                <input autoComplete="off" type="text" name="last_name" value={formData.last_name} onChange={handleChange} placeholder='Enter your last name...' />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Email</label>
                <input autoComplete="off" type="text" name="email" value={formData.email} onChange={handleChange} placeholder='Enter your email...' />
              </div>
              <div className={styles.inputGroup}>
                <label>Phone</label>
                <input autoComplete="off" inputMode="numeric" type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder='Enter your phone...' />
              </div>
            </div>
            <div className={styles.row} style={{ marginBottom: '14px' }}>
              <div className={styles.inputGroup}>
                <label>Account Pin</label>
                <div>
                  <input autoComplete="off" inputMode="numeric" type={showAccountPin ? "text" : "password"} name="account_pin" value={formData.account_pin} onChange={handleChange} placeholder='Enter your 6 digits account pin...' maxLength={6} minLength={6} />
                  <button type="button" onClick={() => setShowAccountPin(!showAccountPin)}>{showAccountPin ? <EyeOff /> : <EyeOpen />}</button>
                </div>
                <small style={{ color: 'var(--error)' }}>This pin is used log in to the app.</small>
              </div>
              <div className={styles.inputGroup}>
                <label>Transaction Pin</label>
                <div>
                  <input autoComplete="off" inputMode="numeric" type={showTransactionPin ? "text" : "password"} name="transaction_pin" value={formData.transaction_pin} onChange={handleChange} placeholder='Enter your 4 digits transaction pin...' maxLength={4} minLength={4} />
                  <button type="button" onClick={() => setShowTransactionPin(!showTransactionPin)}>{showTransactionPin ? <EyeOff /> : <EyeOpen />}</button>
                </div>
                <small style={{ color: 'var(--error)' }}>This pin is used to authorize transactions.</small>
              </div>
            </div>
            <button type="button" onClick={handleSubmit} disabled={loading} style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}>{loading ? "Registering..." : "Register"}</button>
          </form>
          <p>Already have an account? <Link to='/login' className={styles.register}>Log In</Link></p>
        </div>
      </div>
    </>
  )
}

export default RegisterPage