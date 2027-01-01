import { useState } from 'react';

import Transaction from '/src/assets/transaction1.webp';
import styles from '../styles/ChargeModal.module.css';

const ClipBoard = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    style={{ scale: 1.5 }}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <rect width="10" height="14" x="6" y="6" fill="currentColor" rx="1.5" />
    <path
      fill="currentColor"
      d="M8.064 5.064A1.5 1.5 0 0 1 8.5 5h7A1.5 1.5 0 0 1 17 6.5v11a1.5 1.5 0 0 1-.064.436A1.5 1.5 0 0 0 18 16.5v-11A1.5 1.5 0 0 0 16.5 4h-7a1.5 1.5 0 0 0-1.436 1.064"
    />
  </svg>
);

/**
 * Payment options.
 * Toggle any of these to `enabled: false` (or comment them out)
 * to hide that option from the modal.
 * Fill in the personal details (address / qr / instructions) later.
 */
const PAYMENT_OPTIONS = [
  // ── Fiat / dollar rails ──────────────────────────────
  {
    id: 'paypal',
    type: 'fiat',
    label: 'PayPal',
    currency: 'USD',
    enabled: import.meta.env.VITE_PP_ENABLED === "true",
    // enabled: import.meta.env.VITE_PP_ENABLED === "true",
    payToLabel: 'Send to (PayPal email)',
    payTo: import.meta.env.VITE_PP_ADDRESS,        // TODO: your PayPal email
    // payTo: 'payments@example.com',        // TODO: your PayPal email
    // optional: link the user can click instead of copy/paste
    // link: 'https://paypal.com/paypalme/yourhandle', // TODO
    instruction: import.meta.env.VITE_PP_INSTRUCTION,
    instructions: 'Send as "Friends & Family" to avoid fees.',
  },
  {
    id: 'zelle',
    type: 'fiat',
    label: 'Zelle',
    currency: 'USD',
    // enabled: false,
    enabled: import.meta.env.VITE_Z_ENABLED === "true",
    payToLabel: 'Send to (Zelle phone or email)',
    payTo: import.meta.env.VITE_Z_ADDRESS,
    // payTo: '+1 (555) 123-4567',           // TODO
    instructions: 'Use your bank app → Zelle → send to the number above.',
  },
  {
    id: 'cashapp',
    type: 'fiat',
    label: 'Cash App',
    currency: 'USD',
    // enabled: false,
    enabled: import.meta.env.VITE_CA_ENABLED === "true",
    payToLabel: 'Send to ($cashtag)',
    payTo: import.meta.env.VITE_CA_ADDRESS,                // TODO
    // link: 'https://cash.app/$yourcashtag',
    instructions: 'Include your order ID in the note.',
  },

  // ── Crypto rails ─────────────────────────────────────
  {
    id: 'btc',
    type: 'crypto',
    label: 'Bitcoin',
    currency: 'BTC',
    enabled: false,
    payToLabel: 'Bitcoin address',
    payTo: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
    network: 'Bitcoin mainnet',
  },
  {
    id: 'usdt',
    type: 'crypto',
    label: 'USDT (TRC-20)',
    currency: 'USDT',
    enabled: false,
    payToLabel: 'USDT address (Tron)',
    payTo: '',                            // TODO
    network: 'Tron',
  },
];

const round = (n, decimals = 8) => Math.round((n + Number.EPSILON) * 10 ** decimals) / 10 ** decimals;

/** Format a number for the given currency. */
function formatAmount(value, currency) {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  }
  // crypto — 8 decimals, trim trailing zeros
  return `${round(value, 8).toString()} ${currency}`;
}

export default function ChargeModal({
  modalOpen,
  onClose,
  onNextClose,
  amount = 0, // base amount the user is transacting
  percent = 2, // charge %
  currency = "USD",
  options = PAYMENT_OPTIONS, // override from parent if needed
  isStamp = false,
}) {
  // Keep only enabled options; if none enabled fall back to first option
  const activeOptions = options.filter((o) => o.enabled);
  const [selectedId, setSelectedId] = useState(activeOptions[0]?.id);
  const [copied, setCopied] = useState(false);

  if (!modalOpen) return null;
  
  const selected = activeOptions.find((o) => o.id === selectedId) ?? activeOptions[0];

  const safeAmount = Number(amount) || 0;

  const decimals = currency === "USD" ? 2 : 8;
  const charge = round(safeAmount * (percent / 100), decimals);
  const total = round(safeAmount + charge, decimals);

  const handleCopy = async () => {
    if (!selected?.payTo) return;
    try {
      await navigator.clipboard.writeText(selected.payTo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback: user can select manually */
    }
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="charge-title"
      onClick={onClose}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">×</button>

        <div className={styles.iconWrap}>
          <img src={Transaction} alt="" className={styles.icon} />
        </div>

        <h2 id="charge-title" className={styles.title}>
          {isStamp ? "Stamp Duty Required" : "Transaction Charge Required"}
        </h2>

        {!isStamp ? <p className={styles.subtitle}>
          A <strong>{percent}% transaction charge</strong> is required to
          complete your transaction. Choose how you'd like to pay below.
        </p> : ""}

        {/* Amount breakdown — formats per-rail currency */}
        <div className={styles.amountBox}>
          <div className={styles.amountRow}>
            <span className={styles.amountLabel}>{isStamp ? "Stamp Duty" : "Transaction amount"}</span>
            <span className={styles.amountValue}>{formatAmount(amount, currency)}</span>
          </div>
          {!isStamp ? <div className={styles.amountRow}>
            <span className={styles.amountLabel}>Charge ({percent}%)</span>
            <span className={styles.amountValue}>{formatAmount(charge, currency)}</span>
          </div> : ""}
          {/* <div className={`${styles.amountRow} ${styles.amountTotal}`}>
            <span className={styles.amountLabel}>Total due</span>
            <span className={styles.amountValue}>{formatAmount(total, currency)}</span>
          </div> */}
        </div>

        {/* Payment method tabs */}
        <label className={styles.fieldLabel}>Payment method</label>
        <div className={styles.tabs} role="tablist">
          {activeOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={opt.id === selected?.id}
              className={`${styles.tab} ${opt.id === selected?.id ? styles.tabActive : ''}`}
              onClick={() => { setSelectedId(opt.id); setCopied(false); }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Pay-to field — label is per-rail */}
        <label className={styles.fieldLabel}>
          {selected?.payToLabel || 'Payment details'}
        </label>
        <div className={styles.addressRow}>
          <input
            type="text"
            value={selected?.payTo || 'Details coming soon'}
            readOnly
            disabled={!selected?.payTo}
            className={styles.addressInput}
            onFocus={(e) => e.target.select()}
            aria-label={selected?.payToLabel}
          />
          <button
            type="button"
            className={styles.copyBtn}
            onClick={handleCopy}
            disabled={!selected?.payTo}
            aria-live="polite"
          >
            <ClipBoard /> {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Optional deep-link (PayPal / Cash App) */}
        {selected?.link && (
          <a
            className={styles.linkBtn}
            href={selected.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {selected.label} →
          </a>
        )}

        {/* Per-rail instructions */}
        {selected?.instruction && (
          <p className={styles.instructions}>{selected.instruction}</p>
        )}
        {selected?.instructions && (
          <p className={styles.instructions}>{selected.instructions}</p>
        )}

        <p className={styles.note}>
          ⚠️ Send the exact amount. Transactions cannot be reversed.
        </p>

        <button className={styles.primaryBtn} onClick={onNextClose}>
          I've sent the payment
        </button>
      </div>
    </div>
  );
}