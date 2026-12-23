import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/AboutPage.module.css';

function AboutPage() {
  const navigate = useNavigate();
  useTitle("About Us");

  return (
    <div className={styles.page}>
      {/* Hero — large type, no card */}
      <section className={styles.hero}>
        <span className={styles.kicker}>ABOUT GORDON'S LEDGER</span>
        <h1>
          We believe banking should be <em>invisible</em>.
        </h1>
        <p>
          Gordon's Ledger is a digital-first bank built on the
          belief that managing money should feel effortless — not like a chore.
        </p>
      </section>

      {/* Story — two-column editorial */}
      <section className={styles.story}>
        <div className={styles.storyLeft}>
          <span className={styles.kicker}>OUR STORY</span>
        </div>
        <div className={styles.storyRight}>
          <p>
            We started because traditional banking was slow, confusing, and
            built for an era before smartphones. Opening an account took weeks.
            Transfers took days. Customer service meant waiting on hold.
          </p>
          <p>
            We rebuilt every part of the experience. One app, one account
            number, zero paperwork. Every feature — from instant transfers to
            self-serve KYC — exists to remove friction from your financial life.
          </p>
        </div>
      </section>

      {/* Values — numbered, no boxes */}
      <section className={styles.values}>
        <span className={styles.kicker}>WHAT WE STAND FOR</span>
        <div className={styles.valueList}>
          <div className={styles.valueRow}>
            <span className={styles.valueNumber}>01</span>
            <div>
              <h3>Security, always</h3>
              <p>
                Bank-grade encryption, transaction PINs, and OTP verification on
                every high-value transfer. Your money is protected by design, not
                by policy.
              </p>
            </div>
          </div>
          <div className={styles.valueRow}>
            <span className={styles.valueNumber}>02</span>
            <div>
              <h3>Speed you can feel</h3>
              <p>
                Transfers settle in seconds. We don't believe in "within 24
                hours." If you send money, it arrives — now.
              </p>
            </div>
          </div>
          <div className={styles.valueRow}>
            <span className={styles.valueNumber}>03</span>
            <div>
              <h3>No fine print</h3>
              <p>
                Every fee, every limit, every policy is clearly stated. We don't
                hide charges in the terms of service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats — horizontal, editorial */}
      <section className={styles.stats}>
        <div className={styles.statRow}>
          <div>
            <h2>500,000+</h2>
            <p>Active customers</p>
          </div>
          <div>
            <h2>$2.3B</h2>
            <p>Processed monthly</p>
          </div>
          <div>
            <h2>99.99%</h2>
            <p>Uptime</p>
          </div>
        </div>
      </section>

      {/* CTA — plain, no card */}
      <section className={styles.cta}>
        <h2>Open an account in 5 minutes.</h2>
        <p>No paperwork. No branch visit. Just your phone.</p>
        <button className={styles.primaryBtn} onClick={() => navigate('/register')}>
          Get Started →
        </button>
      </section>
    </div>
  );
}

export default AboutPage;