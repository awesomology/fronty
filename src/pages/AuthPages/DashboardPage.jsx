import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../context/AuthContext';
import { useError } from '../../context/ErrorContext';
import { useTitle } from '../../hooks/title';

import Logo from '/favicon.png';
import Menu from '../../components/Menu';
import NoticeBanner from '../../components/NoticeBanner';
import ThemeToggle from '../../components/ThemeToggle';
import TransactionItem from '../../components/TransactionItem';
import styles from '../../styles/DashboardPage.module.css';
import LoadingOverlay from '../../ui/LoadingOverlay';

const EyeOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const EyeOff = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#999" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
)

function DashboardPage() {
  const { user, updateUser, logout } = useAuth();
  const { getErrorMessage } = useError();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [balanceShown, setBalanceShown] = useState(() => {
    const saved = localStorage.getItem('balance');
    return saved !== 'false';
  });
  const [stats, setStats] = useState({ total_in: 0, total_out: 0, month: '' });
  const [transactions, setTransactions] = useState([]);
  const recentTransactions = transactions.slice(0, 5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const [tError, setTError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('balance', balanceShown);
  }, [balanceShown]);

  useEffect(() => {
    const refreshUser = async () => {
      try {
        const response = await api.get('/me/');
        updateUser(response.data);
      } catch (err) {
        triggerError(getErrorMessage(err, "Failed to refresh user."));
      }
    };
    refreshUser();
  }, []);

  useEffect(() => {
    if (user?.accounts?.length > 0) {
      const currentId = selectedAccount?.id;
      const matched = user.accounts.find(a => a.id === currentId);
      setSelectedAccount(matched || user.accounts[0]);
    }
  }, [user]);

  useEffect(() => {
    if (!selectedAccount) return;
    const fetchStats = async () => {
      try {
        const response = await api.get(`/dashboard-stats/?account_id=${selectedAccount.id}`);
        setStats(response.data);
      } catch (err) {
        triggerError(getErrorMessage(err, "Failed to load dashboard data."))
      }
    }
    fetchStats();
  }, [selectedAccount]);

  useEffect(() => {
    const fetchTransactionData = async () => {
      try {
        const response = await api.get('/transactions/');
        setTransactions(response.data.transactions.slice(0, 5)); // Only keep 5 for dashboard
      } catch (err) {
        setTError(getErrorMessage(err, "Failed to load transaction data."))
      } finally {
        setLoading(false)
      }
    };
    fetchTransactionData();
  }, []);

  const toggleBalance = () => {
    setBalanceShown(prev => !prev);
  };

  const firstLetter = `${user?.first_name?.charAt(0)}`.toUpperCase() || '?';

  useTitle("Dashboard");

  const triggerError = (msg) => {
    setError(msg);
    setShowError(true);
  };

  useEffect(() => {
    if (!error) return;

    const hideTimer = setTimeout(() => {
      setShowError(false); // 1. Start slide-out animation
    }, 5000);

    const clearTimer = setTimeout(() => {
      setError(""); // 2. Clear text AFTER animation is done
    }, 5000 + 400); // 5s + your 1.4s animation

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(clearTimer);
    };
  }, [error]);
  return (
    <div className={styles.page}>
      {loading && (
        <LoadingOverlay />
      )}
      <h1 className={`${styles.genError} ${showError ? styles.errorIn : styles.errorOut}`}>{error}</h1>
      <nav className={styles.dashNav}>
        <div className={styles.leftSide}>
          <Link to={'/profile'} className={styles.user}>
            <div className={styles.avatar}>{user?.profile_pic ? <img src={user.profile_pic} alt="Profile" title='Profile' className={styles.avatarImg} /> : <p>{ firstLetter }</p>}</div>
          </Link>
          <h2>Hi, { user?.first_name }</h2>
        </div>
        <div className={styles.rightSide}>
          <ThemeToggle />
          <Menu />
        </div>
      </nav>
      <main className={styles.main}>
        <select 
          className={styles.dMASelect}
          value={selectedAccount?.id} 
          onChange={(e) => setSelectedAccount(user.accounts.find(a => a.id === parseInt(e.target.value)))}
        >
          {user?.accounts?.map(acc => (
            <option key={acc.id} value={acc.id}>
              {acc.account_type.replace('_', ' ').toUpperCase()} ACCOUNT - {balanceShown ? `$${Number(acc.balance).toLocaleString()}` : "****"}
            </option>
          ))}
        </select>
        <div className={styles.mainCard}>
          <div className={styles.top}>
            <div className={styles.balance}>
              <small>Wallet balance <button onClick={toggleBalance}>{balanceShown ? <EyeOff /> : <EyeOpen />}</button></small>
              <h2>{balanceShown ? Number(selectedAccount?.balance || 0.00).toLocaleString() : "****"}</h2>
            </div>
            <div className={styles.transactions}>
              <Link to='/transactions'>Transaction history {'>'}</Link>
            </div>
          </div>
          <div className={styles.bottom}>
            <hr />
            <h3>{stats.month}</h3>
            <div>
              <div>
                <div className={styles.iconBg}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff0000ab"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1={12} y1={2} x2={12} y2={17}></line>
                    <line x1={12} y1={2} x2={6} y2={10}></line>
                    <line x1={12} y1={2} x2={18} y2={10}></line>
                  </svg>
                </div>
                <div>
                  <small>Total Out</small>
                  <h3>{balanceShown ? Number(stats.total_out).toLocaleString() : "****"}</h3>
                </div>
              </div>
              <div>
                <div className={styles.iconBg}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#42e442"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1={12} y1={2} x2={12} y2={17}></line>
                    <line x1={12} y1={17} x2={6} y2={10}></line>
                    <line x1={12} y1={17} x2={18} y2={10}></line>
                  </svg>
                </div>
                <div>
                  <small>Total In</small>
                  <h3>{balanceShown ? Number(stats.total_in).toLocaleString() : "****"}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.quickActions}>
          <Link to='/transfer'>
            <div>
              <h3>T</h3>
            </div>
            <h3>Transfer</h3>
          </Link>
          <Link to='/deposit'>
            <div>
              <h3>A</h3>
            </div>
            <h3>Add Money</h3>
          </Link>
          {/* <Link to='/pay'>
            <div>
              <h3>P</h3>
            </div>
            <h3>Pay Bills</h3>
          </Link> */}
          {/* <Link to='/airtime'>
            <div>
              <h3>B</h3>
            </div>
            <h3>Buy Airtime</h3>
          </Link> */}
        </div>
        <NoticeBanner />
        <div className={styles.recentSection}>
          <div className={styles.sectionHeader}>
            <h3>Recent Transactions</h3>
            <button onClick={() => navigate('/transactions', { preventScrollReset: true })}>See All</button>
          </div>
          
          {tError ? (
            <div className={styles.errorState}>{tError}</div>
          ) : transactions.length === 0 ? (
            <div className={styles.emptyState}>No transactions yet.</div>
          ) : (
            <div className={styles.list}>
              {recentTransactions.map((trx) => (
                <TransactionItem key={trx.id} trx={trx} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
