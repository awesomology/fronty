// pages/AuthPages/TransactionPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useTitle } from '../../hooks/title';
import styles from '../../styles/TransactionPage.module.css';

import LoadingOverlay from '../../ui/LoadingOverlay';
import Menu from '../../components/Menu';
import ThemeToggle from '../../components/ThemeToggle';

const ArrowRight = () => (
	<svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<polyline points="10 5 16 13 10 20" />
	</svg>
)

export default function TransactionPage() {
	const navigate = useNavigate();
	const [transactions, setTransactions] = useState([]);
	const [search, setSearch] = useState('');
	const [filterType, setFilterType] = useState('all');
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	useTitle("Transactions")

	useEffect(() => {
		const fetchAllTransactions = async () => {
			try {
				const response = await api.get('/transactions/');
				setTransactions(response.data.transactions);
			} catch (err) {
				setError('Failed to load transactions.');
			} finally {
				setLoading(false);
			}
		};
		fetchAllTransactions();
	}, []);

	// Filter transactions based on search input
	const filteredTransactions = transactions.filter((trx) => {
		const isCredit = trx.transaction_type === 'transfer_in' || trx.transaction_type === 'deposit';

		if (filterType === 'credit' && !isCredit) return false;
		if (filterType === 'debit' && isCredit) return false;

		// Search filter
		if (!search.trim()) return true;
		const q = search.toLowerCase();
		return (
			(trx.reference || '').toLowerCase().includes(q) ||
			trx.transaction_type.replace(/_/g, ' ').toLowerCase().includes(q) ||
			(trx.counterparty_name || '').toLowerCase().includes(q) ||
			(isCredit ? 'credit from' : 'debit to').toLowerCase().includes(q) ||
			String(trx.amount).includes(q)
		);
	});

	const isCredit = (trx) => {
		return trx.transaction_type.includes('in') || trx.transaction_type === 'deposit'
	}

	const handleClick = (trxId) => {
		sessionStorage.setItem('scroll-/transactions', String(window.scrollY));
		navigate(`/transactions/${String(trxId)}`, { preventScrollReset: true });
	};

	return (
		<>
			{loading && (
				<LoadingOverlay />
			)}
			<div className={styles.page}>
				<header className={styles.header}>
					<div className={styles.div}>
						<button onClick={() => navigate(-1)} className={styles.backBtn}><ArrowRight /></button>
						<h2>Transaction History</h2>
					</div>
					<div className={`${styles.div} ${styles.one}`}>
						<ThemeToggle />
						<Menu />
					</div>
				</header>

				<div className={styles.controls}>
					<input
						type="text"
						placeholder="Search by name, reference, amount or type..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						className={styles.searchInput}
					/>
					<select
						value={filterType}
						onChange={(e) => setFilterType(e.target.value)}
						className={styles.filterSelect}
					>
						<option value="all">All transactions</option>
						<option value="credit">Credits only (money in)</option>
						<option value="debit">Debits only (money out)</option>
					</select>
				</div>

				{loading ? (
					<p className={styles.statusMsg}>Loading transactions...</p>
				) : error ? (
					<p className={styles.statusMsg} style={{ color: 'var(--error)' }}>{error}</p>
				) : filteredTransactions.length === 0 ? (
					<p className={styles.statusMsg}>No transactions found.</p>
				) : (
					<div className={styles.list}>
						{filteredTransactions.map(trx => (
							<div
								key={trx.id}
								className={styles.item}
								onClick={() => handleClick(trx.id)}
								style={{ cursor: 'pointer' }}
							>
								<div className={styles.left}>
									<div className={`${styles.icon} ${isCredit(trx) ? styles.creditBg : styles.debitBg}`}>
										{isCredit(trx) ? '↓' : '↑'}
									</div>
									<div className={styles.details}>
										<h4>{trx.transaction_type.replace('_', ' ').toUpperCase()}</h4>
										<p className={styles.counterParty}>
											{isCredit(trx) ? 'From: ' : 'To: '}
											{trx.counterparty_name || 'Unknown'}
										</p>
										<small>{new Date(trx.created_at).toLocaleString()}</small>
									</div>
								</div>

								<div className={styles.right}>
									<h4 className={isCredit(trx) ? styles.credit : styles.debit}>
										{isCredit(trx) ? '+' : '-'} ${Number(trx.amount).toLocaleString()}
									</h4>
									<small className={styles.ref}>{trx.reference}</small>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</>
	);
}