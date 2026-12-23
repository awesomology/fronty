import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useError } from '../../context/ErrorContext';

import Menu from '../../components/Menu';
import ThemeToggle from '../../components/ThemeToggle';
import { useTitle } from '../../hooks/title';
import styles from '../../styles/DepositPage.module.css';

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)

function DepositPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const { getErrorMessage } = useError();
  const [selectedAccount, setSelectedAccount] = useState(null);

  useTitle("Deposit")

  useEffect(() => {
    const refreshUser = async () => {
      try {
        const response = await api.get('/me/');
        updateUser(response.data);
      } catch (err) {
        getErrorMessage(err, "Failed to refresh user.");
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

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowRight />
          </button>
          <h2>Deposit</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.requestCard}>
          <select 
            className={styles.dMASelect}
            value={selectedAccount?.id} 
            onChange={(e) => setSelectedAccount(user.accounts.find(a => a.id === parseInt(e.target.value)))}
            style={{ borderRadius: 30, padding: 3, outline: 'none' }}
          >
            {user?.accounts?.map(acc => (
              <option key={acc.id} value={acc.id}>
                {acc.account_type.replace('_', ' ').toUpperCase()} ACCOUNT
                {/* - ${Number(acc.balance).toLocaleString()} */}
              </option>
            ))}
          </select>
          <h3>Please deposit into the account below.</h3>
          <h2>{`${user?.first_name} ${user?.last_name}`}</h2>
          <input
            type="text"
            value={String(selectedAccount?.account_number)}
            readOnly
            disabled={false}
            onFocus={(e) => e.target.select()}
            aria-label={"Account number"}
          />
        </div>
      </main>
    </div>
  )
}

export default DepositPage