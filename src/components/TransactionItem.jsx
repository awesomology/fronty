// components/TransactionItem.jsx
import { useNavigate } from 'react-router-dom';
import styles from '../styles/TransactionItem.module.css';

export default function TransactionItem({ trx, onClick }) {
  const navigate = useNavigate()
  const isCredit = trx.transaction_type === 'transfer_in' || trx.transaction_type === 'deposit';
  
  return (
    // <div className={styles.item} onClick={() => onClick(trx)}>
    <div className={styles.item} onClick={() => navigate(`/transactions/${trx.id}`)}>
      <div className={styles.icon}>
        {isCredit ? '↓' : '↑'}
      </div>
      <div className={styles.details}>
        <p className={styles.type}>
          {trx.transaction_type.replace('_', ' ').toUpperCase()}
        </p>
        <small>{new Date(trx.created_at).toLocaleDateString()}</small>
      </div>
      <div className={styles.amount}>
        <p className={isCredit ? styles.credit : styles.debit}>
          {isCredit ? '+' : '-'} ${Number(trx.amount).toLocaleString()}
        </p>
      </div>
    </div>
  );
}