// pages/AuthPages/TransferPage.jsx

import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useTitle } from '../../hooks/title';
import { useAuth } from '../../context/AuthContext';

import Logo from '/favicon.png'
import Transaction from '../../assets/transaction1.webp';
import styles from '../../styles/TransferPage.module.css';
import ChargeModal from '../../components/ChargeModal';
import ThemeToggle from '../../components/ThemeToggle';
import Menu from '../../components/Menu';

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)
const ClipBoard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <rect width="10" height="14" x="6" y="6" fill="currentColor" rx="1.5" />
    <path fill="currentColor" d="M8.064 5.064A1.5 1.5 0 0 1 8.5 5h7A1.5 1.5 0 0 1 17 6.5v11a1.5 1.5 0 0 1-.064.436A1.5 1.5 0 0 0 18 16.5v-11A1.5 1.5 0 0 0 16.5 4h-7a1.5 1.5 0 0 0-1.436 1.064" />
  </svg>
)

function TransferPage() {
  const { user, setIsCriticalFlow } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const prefilled = location.state?.beneficiary;
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [formData, setFormData] = useState({
    account_name: '',
    account_number: prefilled?.account_number || '',
    amount: '',
    transaction_pin: '',
  });
  const [requiresOTP, setRequiresOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const numericAmount = Number(String(formData.amount).replace(/,/g, '')) || 0;

  useTitle("Transfer");

  useEffect(() => {
    if (user?.accounts?.length > 0) {
      setSelectedAccountId(user.accounts[0].id);
    }
  }, [user]);

  useEffect(() => {
    if (requiresOTP) {
      setIsCriticalFlow(true);
    } else {
      setIsCriticalFlow(false);
    }

    return () => setIsCriticalFlow(false);
  }, [requiresOTP, setIsCriticalFlow])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const handleCharge = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await api.post('/transfer/pre-one/', {
        sender_account_id: selectedAccountId,
        receiver_name: formData.account_name,
        receiver_account_number: formData.account_number,
        amount: formData.amount,
        transaction_pin: formData.transaction_pin,
      });

      if (response.data.error) {
        setError(response.data.error || "Make sure to fill all fields with appropriate information.");
        return;
      } else {
        setModalOpen(true);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed.');
    } finally {
      setLoading(false);
    }
  }

  const handleChargeTwo = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await api.post('/transfer/one/', {
        sender_account_id: selectedAccountId,
        receiver_name: formData.account_name,
        receiver_account_number: formData.account_number,
        amount: formData.amount,
        transaction_pin: formData.transaction_pin,
      });
      setModalOpen(false);
      navigate("/notifications");
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed.');
    } finally {
      setLoading(false);
    }
  }

  /**
   * Handles the transfer form submission.
   * 
   * Validates inputs, sends a POST request to `/transfer/`.
   * If the backend requires OTP (amount >= 10000), toggles the OTP view.
   * Otherwise, navigates to the dashboard on success.
   * 
   * @async
   * @param {React.FormEvent<HTMLFormElement>} e - The form submit event.
   * @returns {Promise<void>}
   * 
   * @throws Will display an error message in the UI if the request fails.
   * 
   * @example
   * // Bound to form:
   * <form onSubmit={handleSubmit}>
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/transfer/', {
        sender_account_id: selectedAccountId,
        receiver_account_number: formData.account_number,
        amount: formData.amount,
        transaction_pin: formData.transaction_pin,
      });

      if (response.data.requires_otp) {
        setRequiresOTP(true);
      } else if (response.data.message === 'Transfer successful.') {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/transfer/confirm-otp/', { otp_code: otpCode });
      if (response.status === 200) {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 5000);

    return () => clearTimeout(timer);
  }, [error])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button onClick={() => navigate(-1)} className={styles.backBtn}><ArrowRight /></button>
          <h2>Transfer</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>
      <main className={styles.transferMain}>
        {requiresOTP ? (
          <form className={styles.form} onSubmit={handleConfirmOTP}>
            {error && <p className={styles.errorField}>{error}</p>}
            <p>A high-value transfer requires an OTP. Check your email.</p>
            <div className={styles.inputGroup}>
              <label>OTP Code</label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                maxLength={6}
                placeholder="012345..."
                autoComplete="off"
                inputMode="numeric"
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Confirm Transfer'}
            </button>
          </form>
        ) : (
          <>
            {modalOpen && (
              <ChargeModal 
                modalOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onNextClose={handleChargeTwo}
                amount={numericAmount}
                currency="USD"
              />
            )}
            <form className={styles.form} onSubmit={handleSubmit}>
              {error && <p className={styles.errorField}>{error}</p>}
              <div className={styles.inputGroup}>
                <label>From Account</label>
                <select
                  value={selectedAccountId || ''}
                  onChange={(e) => setSelectedAccountId(parseInt(e.target.value))}
                  className={styles.select}
                >
                  {user?.accounts?.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.account_type.toUpperCase()} (${Number(acc.balance).toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Receiver's Account Name</label>
                  <input
                    name="account_name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.account_name}
                    onChange={handleChange}
                    maxLength={60}
                    required
                    autoComplete="off"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Receiver's Account Number</label>
                  <input
                    name="account_number"
                    type="text"
                    placeholder="0123456789"
                    value={formData.account_number}
                    onChange={handleChange}
                    maxLength={10}
                    required
                    autoComplete="off"
                    inputMode="numeric"
                  />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Amount ($)</label>
                  <input
                    name="amount"
                    type="number"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    inputMode="numeric"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Transaction PIN</label>
                  <input
                    name="transaction_pin"
                    type="password"
                    placeholder="****"
                    maxLength={4}
                    value={formData.transaction_pin}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    inputMode="numeric"
                  />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <input type="checkbox" name="beneficiary" />
                <small>Save as beneficiary</small>
              </div>
              <button type="button" onClick={handleCharge} disabled={loading}>
                {loading ? 'Processing...' : 'Send Money'}
              </button>
              <img src={Logo} className={styles.logo}></img>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

export default TransferPage