import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/LegalPage.module.css';

function TermsOfServicePage() {
  const navigate = useNavigate();
  useTitle("Terms of Service");

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

      <article className={styles.article}>
        <header>
          <span className={styles.kicker}>LEGAL</span>
          <h1>Terms of Service</h1>
          <p className={styles.lastUpdated}>Last updated: 10 December 2026</p>
        </header>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By creating an account with Gordon's Ledger, you agree to these Terms of Service and to our Privacy Policy. If you do not agree, do not use the service.
          </p>
        </section>

        <section>
          <h2>2. Eligibility</h2>
          <p>
            You must be at least 18 years old and a certified resident to open an account. By registering, you confirm that the information you provide is accurate and complete.
          </p>
        </section>

        <section>
          <h2>3. Your Account</h2>
          <p>
            You are responsible for keeping your Account PIN and Transaction PIN confidential. You must not share your PIN with anyone, including persons claiming to represent Gordon's Ledger. All transactions authorized by your PIN will be considered authorized by you.
          </p>
        </section>

        <section>
          <h2>4. Account Tiers and Limits</h2>
          <p>
            Your account tier determines your daily transfer limit. Tier 1 accounts are limited to $50,000 per day. Tier 2 accounts are limited to $500,000 per day. Tier 3 accounts are limited to $1,000,000 per day. Limits may be updated based on regulatory changes.
          </p>
        </section>

        <section>
          <h2>5. Transfers and Reversals</h2>
          <p>
            Once a transfer has settled, it cannot be reversed. If you believe you have sent money in error, contact support immediately — but we cannot guarantee recovery. Always verify the recipient account number before confirming a transfer.
          </p>
        </section>

        <section>
          <h2>6. Prohibited Uses</h2>
          <p>You may not use Gordon's Ledger to:</p>
          <ul>
            <li>Facilitate money laundering, terrorist financing, or other illegal activity.</li>
            <li>Impersonate another person or misrepresent your identity.</li>
            <li>Attempt to gain unauthorized access to another user's account.</li>
            <li>Use automated tools to scrape or interfere with the service.</li>
          </ul>
        </section>

        <section>
          <h2>7. Account Suspension</h2>
          <p>
            We may suspend or close your account if we detect suspicious activity, if you violate these Terms, or if we are required to do so by a regulator.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            Gordon's Ledger is not liable for losses resulting from unauthorized use of your PIN, from your failure to follow security best practices, or from events beyond our reasonable control (including network outages, force majeure, or regulatory action).
          </p>
        </section>

        <section>
          <h2>9. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Significant changes will be communicated by email at least 14 days before taking effect.
          </p>
        </section>

        <section>
          <h2>10. Governing Law</h2>
          <p>
            These Terms are governed by the laws of our financial institution.
          </p>
        </section>

        <section>
          <h2>11. Contact</h2>
          <p>
            Questions about these Terms? Email us at <strong>legal@gordonsledger.com</strong>.
          </p>
        </section>
      </article>
    </div>
  );
}

export default TermsOfServicePage;