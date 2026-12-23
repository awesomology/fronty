import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useTitle } from '../../hooks/title';
import styles from '../../styles/BeneficiaryPage.module.css';
import ThemeToggle from '../../components/ThemeToggle';
import Menu from '../../components/Menu';

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
);

function BeneficiaryPage() {
  const navigate = useNavigate();
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  useTitle("Beneficiaries");

  // Fetch beneficiaries
  useEffect(() => {
    const fetchBeneficiaries = async () => {
      try {
        const response = await api.get('/beneficiaries/');
        setBeneficiaries(response.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load beneficiaries.');
      } finally {
        setLoading(false);
      }
    };
    fetchBeneficiaries();
  }, []);

  const filtered = beneficiaries.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.account_number.includes(search)
  );

  const handleDelete = async (id) => {
    try {
      await api.delete(`/beneficiaries/delete/${id}/`);
      setBeneficiaries(prev => prev.filter(b => b.id !== id));
      setConfirmDelete(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete beneficiary.');
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.div}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowRight />
          </button>
          <h2>Beneficiaries</h2>
        </div>
        <div className={styles.div}>
          <ThemeToggle />
          <Menu />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.controls}>
          <input
            type="text"
            placeholder="Search by name or account number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        {loading ? (
          <p className={styles.statusMsg}>Loading beneficiaries...</p>
        ) : filtered.length === 0 ? (
          <div className={styles.empty}>
            <h3>No beneficiaries yet</h3>
            <p>Save beneficiaries from your transaction receipts, or enable "Save as beneficiary" when sending money.</p>
            <button onClick={() => navigate('/transactions')} className={styles.primaryBtn}>
              View Transactions
            </button>
          </div>
        ) : (
          <div className={styles.list}>
            {filtered.map(b => (
              <div key={b.id} className={styles.item}>
                <div className={styles.left}>
                  <div className={styles.avatar}>
                    {b.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <h4>{b.name}</h4>
                    <p className={styles.accountNumber}>{b.account_number}</p>
                  </div>
                </div>
                <div className={styles.actions}>
                  <button
                    className={styles.sendBtn}
                    onClick={() => navigate('/transfer', { state: { beneficiary: b } })}
                  >
                    Send <ArrowRight />
                  </button>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => setConfirmDelete(b)}
                    title="Remove beneficiary"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" />
                      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {confirmDelete && (
        <div className={styles.overlay} onClick={() => setConfirmDelete(null)}>
          <div className={styles.confirmCard} onClick={(e) => e.stopPropagation()}>
            <h4>Remove beneficiary?</h4>
            <p>Remove <strong>{confirmDelete.name}</strong> ({confirmDelete.account_number}) from your list?</p>
            <div className={styles.confirmActions}>
              <button className={styles.cancelBtn} onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className={styles.dangerBtn} onClick={() => handleDelete(confirmDelete.id)}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BeneficiaryPage;