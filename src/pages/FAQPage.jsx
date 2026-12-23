import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/FAQPage.module.css';

const FAQS = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How do I open an account?',
        a: "Tap Register, fill in your name, email, and phone number, and choose a 6-digit Account PIN and a 4-digit Transaction PIN. You'll receive a verification email within seconds. Click the link in that email to activate your account.",
      },
      {
        q: 'What is the difference between my Account PIN and my Transaction PIN?',
        a: 'Your Account PIN (6 digits) is used to log into the app. Your Transaction PIN (4 digits) is used to authorize money transfers. Keep them different, and never share either with anyone — not even someone claiming to be from Gordon\'s Ledger.',
      },
      {
        q: 'How long does verification take?',
        a: 'Email verification is instant. KYC document review takes up to 24 hours during business days. You will be notified by email whether your documents were approved or rejected.',
      },
    ],
  },
  {
    category: 'Transfers & Payments',
    questions: [
      {
        q: 'How long do transfers take?',
        a: 'Transfers between Gordon\'s Ledger accounts settle in under two seconds. You do not need to wait for business hours or bank holidays.',
      },
      {
        q: 'Why was my transfer blocked?',
        a: 'There are several reasons a transfer might fail: insufficient balance, an expired session, a KYC tier limit exceeded, or a failed OTP verification. The app tells you the exact reason in the error message. If the reason is unclear, contact support.',
      },
      {
        q: 'What are the daily transfer limits?',
        a: 'Tier 1 accounts have a $50,000 daily limit. Tier 2 accounts have a $500,000 daily limit. Tier 3 accounts have a $1,000,000 daily limit. These limits reset at midnight each day.',
      },
      {
        q: 'Can I cancel a transfer after I have sent it?',
        a: 'No. Once a transfer has settled, it cannot be reversed. This is why we require PIN confirmation and, for high-value transfers, OTP verification. Double-check the recipient account number before confirming.',
      },
    ],
  },
  {
    category: 'Security & PIN',
    questions: [
      {
        q: 'I forgot my Account PIN. How do I reset it?',
        a: "On the login screen, tap 'Forgot PIN'. Enter your email or phone number. We'll send a 6-digit OTP to your registered email. Enter the OTP and your new PIN to reset it.",
      },
      {
        q: 'Why do high-value transfers require an OTP?',
        a: 'Any transfer above $10,000 triggers a one-time password sent to your email. This is a second layer of security in case someone has gained access to your phone. You cannot complete the transfer without it.',
      },
      {
        q: 'What should I do if I suspect fraud?',
        a: 'Immediately change your Account PIN and Transaction PIN, and contact support at support@gordonsledger.com. If you believe your device has been compromised, log out of all sessions and reinstall the app.',
      },
    ],
  },
  {
    category: 'Account & KYC',
    questions: [
      {
        q: 'Why do you need my selfie and utility bill?',
        a: 'These documents prove you are a real person living at a real address. They are required by financial regulations to unlock higher transaction limits. All documents are encrypted and stored securely.',
      },
      {
        q: 'Can I have more than one account?',
        a: 'Yes. Every user has a Savings account by default. You can open a Current account and a Fixed Deposit account from the Accounts page.',
      },
      {
        q: 'How do I close my account?',
        a: 'Contact support with a written request. We will process the closure within 5 business days, after verifying that all pending transactions have settled and your balance has been withdrawn.',
      },
    ],
  },
];

function FAQPage() {
  const navigate = useNavigate();
  useTitle("FAQ");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.kicker}>SUPPORT</span>
        <h1>Frequently asked questions</h1>
        <p>Answers to the questions we hear most often.</p>
      </header>

      {FAQS.map((section) => (
        <section key={section.category} className={styles.section}>
          <h2 className={styles.category}>{section.category}</h2>
          <div className={styles.faqList}>
            {section.questions.map((faq, i) => (
              <details key={i} className={styles.faq}>
                <summary>
                  <span>{faq.q}</span>
                  <span className={styles.chevron}>+</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <section className={styles.cta}>
        <h2>Still need help?</h2>
        <p>Send us a message and we'll reply within 24 hours.</p>
        <button className={styles.primaryBtn} onClick={() => navigate('/contact')}>
          Contact Support →
        </button>
      </section>
    </div>
  );
}

export default FAQPage;