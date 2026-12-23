import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/LegalPage.module.css';

function PrivacyPolicyPage() {
  const navigate = useNavigate();
  useTitle("Privacy Policy");

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

      <article className={styles.article}>
        <header>
          <span className={styles.kicker}>LEGAL</span>
          <h1>Privacy Policy</h1>
          <p className={styles.lastUpdated}>Last updated: 10 December 2026</p>
        </header>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Gordon's Ledger ("we", "our", "us") respects your privacy and is committed to protecting your personal data. This policy explains what we collect, how we use it, and the rights you have over your information.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <p>We collect the following categories of personal information:</p>
          <ul>
            <li><strong>Identity data:</strong> first name, last name, date of birth, and government-issued identification (for KYC).</li>
            <li><strong>Contact data:</strong> email address, phone number, and residential address.</li>
            <li><strong>Financial data:</strong> account numbers, transaction history, balances, and payment details.</li>
            <li><strong>Device data:</strong> IP address, browser type, device identifiers, and login timestamps.</li>
            <li><strong>Biometric verification:</strong> selfie images submitted for identity verification. These are used only for verification and are not shared with third parties.</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Provide and maintain your banking account.</li>
            <li>Verify your identity under applicable KYC and anti-money laundering laws.</li>
            <li>Process transfers and detect fraudulent activity.</li>
            <li>Comply with regulatory and tax obligations.</li>
            <li>Send you transaction alerts and important service updates.</li>
          </ul>
        </section>

        <section>
          <h2>4. How We Protect Your Information</h2>
          <p>
            All PINs and passwords are hashed using industry-standard salted encryption. Data in transit is encrypted using TLS. Data at rest is encrypted at the database level. Access to your information is restricted to authorized personnel on a need-to-know basis.
          </p>
        </section>

        <section>
          <h2>5. Sharing Your Information</h2>
          <p>
            We do not sell your personal data. We share it only with:
          </p>
          <ul>
            <li>Regulators and law enforcement, where required by law.</li>
            <li>Payment processors and partner banks, to complete transactions.</li>
            <li>Identity verification providers, to process KYC documents.</li>
          </ul>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access a copy of the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your data, subject to legal retention obligations.</li>
            <li>Withdraw consent for marketing communications at any time.</li>
          </ul>
        </section>

        <section>
          <h2>7. Data Retention</h2>
          <p>
            We retain your personal data for as long as your account is active, and for a minimum of seven years after account closure, as required by financial regulations.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            For any questions about this policy, contact us at <strong>privacy@gordonsledger.com</strong>.
          </p>
        </section>
      </article>
    </div>
  );
}

export default PrivacyPolicyPage;