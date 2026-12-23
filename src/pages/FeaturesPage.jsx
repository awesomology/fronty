import { Link } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/FeaturesPage.module.css';

function FeaturesPage() {
  useTitle('Features');

  const features = [
    { title: 'Open account', desc: 'Start banking in minutes with our app.' },
    { title: 'Mobile banking', desc: 'Manage money from anywhere, anytime.' },
    { title: 'Our platform', desc: 'Built for speed and security.' },
    { title: 'Security features', desc: 'Your funds protected, always.' },
    { title: 'Accounts', desc: 'Choose the right account for you.' },
    { title: 'Transfers', desc: 'Send money fast and easy.' },
    { title: 'Payments', desc: 'Pay bills without the hassle.' },
    { title: 'Savings', desc: 'Grow your money over time.' },
  ];

  return (
    <main className={styles.page}>
      {/* ── Hero ───────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Features</p>
          <h1 className={styles.heroTitle}>
            Everything you need to manage your money.
          </h1>
          <p className={styles.heroLead}>
            Powerful features designed for simplicity, speed, and security —
            all in one account.
          </p>
        </div>
      </section>

      {/* ── Feature list ───────────────────────────────── */}
      <section className={styles.features}>
        <div className={styles.featuresInner}>
          <aside className={styles.sectionAside}>
            <p className={styles.sectionLabel}>What's included</p>
            <h2 className={styles.sectionTitle}>
              Built for everyday banking, and the moments that matter.
            </h2>
          </aside>

          <ol className={styles.list}>
            {features.map((feat, i) => (
              <li key={feat.title} className={styles.row}>
                <span className={styles.index}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={styles.rowBody}>
                  <h3 className={styles.rowTitle}>{feat.title}</h3>
                  <p className={styles.rowDesc}>{feat.desc}</p>
                </div>
                <Link to="/register" style={{ border: "none" }} className={styles.rowLink}>
                  Get started
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <div>
            <h2 className={styles.ctaTitle}>Ready to get started?</h2>
            <p className={styles.ctaLead}>
              Join thousands of users who trust Gordon's Ledger Bank.
            </p>
          </div>
          <Link to="/register" className={styles.ctaBtn}>
            Open a free account
          </Link>
        </div>
      </section>
    </main>
  );
}

export default FeaturesPage;