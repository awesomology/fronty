import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/ServicesPage.module.css';

function ServicesPage() {
  const navigate = useNavigate();
  useTitle("Services");

  const services = [
    {
      n: "01",
      title: "Instant Transfers",
      description:
        "Send money to any account in seconds. Choose the account you're sending from, and we handle the rest.",
    },
    {
      n: "02",
      title: "Multiple Accounts",
      description:
        "Savings, Current, and Fixed Deposit — all under one login. Move money between them instantly.",
    },
    {
      n: "03",
      title: "Bill Payments",
      description:
        "Pay electricity, airtime, cable TV, and internet without leaving the app. Scheduled payments available.",
    },
    {
      n: "04",
      title: "Saved Beneficiaries",
      description:
        "Store recipients once. Send with a tap. Beneficiaries are added from receipts, so account numbers are always verified.",
    },
    {
      n: "05",
      title: "Secure KYC",
      description:
        "Upload your ID and utility bill once. Unlock higher limits as you tier up — all from the app.",
    },
    {
      n: "06",
      title: "PIN & OTP Protection",
      description:
        "Every transaction is protected by a 4-digit PIN. High-value transfers trigger OTP verification for extra safety.",
    },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.kicker}>SERVICES</span>
        <h1>Everything you need. Nothing you don't.</h1>
        <p>
          Six services. One app. Built to disappear into the background of your
          day.
        </p>
      </section>

      <section className={styles.list}>
        {services.map((s) => (
          <div key={s.n} className={styles.row}>
            <span className={styles.rowNumber}>{s.n}</span>
            <h2>{s.title}</h2>
            <p>{s.description}</p>
          </div>
        ))}
      </section>

      <section className={styles.cta}>
        <h2>Try Gordon's Ledger today.</h2>
        <button className={styles.primaryBtn} onClick={() => navigate('/register')}>
          Create account →
        </button>
      </section>
    </div>
  );
}

export default ServicesPage;