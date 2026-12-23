// pages/AuthPages/TransactionDetailsPage.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import styles from '../../styles/TransactionDetailsPage.module.css';
import LoadingOverlay from '../../ui/LoadingOverlay';
import { useTitle } from '../../hooks/title';

const ArrowRight = () => (
  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="10 5 16 13 10 20" />
  </svg>
)

export default function TransactionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trx, setTrx] = useState(null);
  const [saveAsBeneficiary, setSaveAsBeneficiary] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useTitle("Transaction Details")

  useEffect(() => {
    const fetchTrx = async () => {
      try {
        const response = await api.get(`/transactions/${id}/`);
        if (response.data.message) setTrx(response.data.transaction);
      } catch (err) {
        if (err.response?.data?.error) setMessage("Failed to fetch transaction", err.response?.data?.error);
      }
    };
    fetchTrx();
  }, [id]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const isCredit = trx?.transaction_type === 'transfer_in' || trx?.transaction_type === 'deposit';

  const handleSaveBeneficiary = async () => {
    setIsSaving(true);
    try {
      const response = await api.post('/beneficiaries/save-from-receipt/', {
        account_number: trx.counterparty_number
      });
      setSaveAsBeneficiary(false);
      if (response.data?.message) setMessage(response.data?.message);
      else if (response.data?.error) setMessage(response.data?.message);
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to save beneficiary");
    } finally {
      setIsSaving(false);
    }
  };

  if (!trx) return <LoadingOverlay />;

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}><ArrowRight /></button>
      <div className={styles.card}>
        {message && <div className={styles.messageOverlay}><p className={styles.messageField}>{message}</p></div>}
        <div className={`${styles.header} ${isCredit ? styles.creditHeader : styles.debitHeader}`}>
          <div className={styles.iconCircle}>
            {isCredit ? '↓' : '↑'}
          </div>
          <h1>{isCredit ? '+' : '-'} ${Number(trx.amount).toLocaleString()}</h1>
          <p className={styles.statusBadge}>{trx.status.toUpperCase()}</p>
        </div>
        
        <div className={styles.body}>
          <div className={styles.section}>
            <h3>{isCredit ? 'Received From' : 'Sent To'}</h3>
            <div className={styles.infoRow}>
              <p className={styles.name}>{trx.counterparty_name}</p>
              <p className={styles.accountNumber}>{trx.counterparty_number}</p>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Transaction Details</h3>
            <div className={styles.detailRow}>
              <span>Reference</span>
              <strong>{trx.reference}</strong>
            </div>
            <div className={styles.detailRow}>
              <span>Date</span>
              <strong>{new Date(trx.created_at).toLocaleString()}</strong>
            </div>
            <div className={styles.detailRow}>
              <span>Balance Before</span>
              <strong>${Number(trx.balance_before).toLocaleString()}</strong>
            </div>
            <div className={styles.detailRow}>
              <span>Balance After</span>
              <strong>${Number(trx.balance_after).toLocaleString()}</strong>
            </div>
          </div>
        </div>

        {/* Save Beneficiary Checkbox (Only for TRANSFER_OUT) */}
        {trx.transaction_type === 'transfer_out' && (
            <div className={styles.beneficiaryBox}>
              <label className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={saveAsBeneficiary} 
                  onChange={(e) => setSaveAsBeneficiary(e.target.checked)} 
                />
                Save {trx.counterparty_name} as a beneficiary
              </label>
              <button 
                className={styles.saveBtn}
                disabled={!saveAsBeneficiary || isSaving} 
                onClick={handleSaveBeneficiary}
              >
                {isSaving ? 'Saving...' : 'Add to Beneficiaries'}
              </button>
            </div>
          )}
      </div>
    </div>
  );
}