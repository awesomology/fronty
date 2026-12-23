export const BLOG_POSTS = [
  {
    slug: 'how-we-secure-your-money',
    title: 'How we secure your money: a look inside our architecture',
    excerpt:
      "Bank-grade encryption, atomic database transactions, and OTP verification. Here is exactly how Gordon's Ledger protects every dollar that moves through the system.",
    category: 'Engineering',
    date: '2026-11-28',
    readTime: 8,
    featured: true,
    body: `
Every time you tap "Send" on a transfer, three independent systems run in parallel.

First, we lock your account row in the database using a SELECT FOR UPDATE query. This prevents two simultaneous requests from both reading the same starting balance — a race condition that, in less careful systems, has allowed users to double-spend their money.

Second, we check your transaction PIN against a hashed value in the database. The PIN itself never leaves your device in plain text. It is compared using the same salted bcrypt hashing algorithm used by banks and password managers worldwide.

Third, if the amount exceeds $10,000, we generate a six-digit one-time password and email it to the address on file. You cannot complete the transfer until you enter the code. The OTP is stored in a separate table, marked as unused, and given a five-minute expiry.

If any of these checks fails, the entire transaction rolls back. No money moves. No ledger entries are created. The database returns to exactly the state it was in before the request began.

This is not a happy accident. It is the result of a belief that banking software must be correct by construction, not correct by hope. When the thing being moved is someone's rent money, "move fast and break things" is not a philosophy you can afford.
    `,
  },
  {
    slug: 'introducing-saved-beneficiaries',
    title: 'Introducing saved beneficiaries',
    excerpt:
      "Save recipients from your transaction receipts and send money with a single tap. No more typing 10-digit account numbers from memory.",
    category: 'Product',
    date: '2026-11-15',
    readTime: 4,
    body: `
We built Gordon's Ledger because we were tired of account numbers.

If you have ever stood in a queue at a bank, scrolling through WhatsApp to find a friend's 10-digit NUBAN, you know the pain. One misplaced digit and your money disappears into a stranger's account. Recovery takes weeks.

Starting today, you can save a beneficiary directly from any transaction receipt. Open the receipt, tap "Save as beneficiary", and the recipient appears in your list — complete with their name and account number, verified against the transfer that just succeeded.

You can also enable "Save as beneficiary" when you send a transfer. We will add the recipient automatically the moment the money arrives.

Saved beneficiaries are protected by our soft-delete system. If you remove someone from your list, we do not delete their record from our database. We mark it as inactive so that the audit trail remains intact — a legal requirement in every regulated banking jurisdiction.

We hope this makes your transfers faster and your mistakes rarer.
    `,
  },
  {
    slug: 'understanding-kyc-tiers',
    title: 'Understanding KYC tiers: why we ask for your ID',
    excerpt:
      "Verification tiers unlock higher transaction limits. Here is what each tier means, what documents you need, and how long approval takes.",
    category: 'Guides',
    date: '2026-11-02',
    readTime: 6,
    body: `
Every bank is required to verify your identity before allowing you to move large sums of money. This is not bureaucracy — it is the global standard set by the Financial Action Task Force to prevent money laundering and terrorist financing.

At Gordon's Ledger, we use three tiers.

Tier 1 is the default. You can transfer up to $50,000 per day. This is enough for most personal banking needs, but not enough to move significant sums.

Tier 2 requires a selfie and a utility bill. Once approved, your daily limit increases to $500,000. The selfie proves you are a real person. The utility bill proves you live at the address you provided.

Tier 3 requires a National ID or International Passport. Once approved, your daily limit increases to $1,000,000 — enough for business transactions and large purchases.

Approval is manual. A member of our compliance team reviews every submission within 24 hours. If your document is blurry or expired, we will send it back with a note explaining why.

Tier 3 users are also exempt from the small transfer fees that apply to lower tiers. This is our way of saying thank you for completing full verification.
    `,
  },
  {
    slug: 'the-case-for-instant-transfers',
    title: 'The case for instant transfers',
    excerpt:
      'Why should a transfer take 24 hours in 2026? We believe it should take seconds — and here is how we made that possible.',
    category: 'Opinion',
    date: '2026-10-20',
    readTime: 5,
    body: `
If you have ever waited a full business day for a bank transfer to clear, you know the frustration.

The 24-hour delay is not a technical limitation. It is a legacy of settlement systems designed in the 1970s, when physical cheques were carried between bank branches by couriers. Each bank had to reconcile its ledger against the other's at the end of the day.

Modern core banking systems can settle transactions in milliseconds. The reason they do not is not because the technology is hard — it is because the incentives to upgrade are weak. Legacy banks earn float interest on money that sits in transit. Every hour of delay is a fraction of a dollar in their pocket.

We are not a legacy bank. Every transfer on Gordon's Ledger settles in under two seconds, end to end. When you tap "Send", the money leaves your account and arrives in the recipient's account before you can close the app.

This is not a feature. It is a baseline. Banking in 2026 should not feel like waiting for a cheque to clear.
    `,
  },
  {
    slug: 'what-we-learned-from-500-users',
    title: 'What we learned from our first 500 users',
    excerpt:
      'Real feedback, surprising usage patterns, and the features we never expected to build. A retrospective on the first three months.',
    category: 'Company',
    date: '2026-10-05',
    readTime: 7,
    body: `
We launched Gordon's Ledger with a simple goal: build a bank that worked like the apps we actually used.

Three months later, 500 users have moved $2.3 billion through the platform. Here is what we learned.

**Most transfers are small.** The median transfer amount is $3,500. Users are sending money to friends, family, and small vendors — not moving millions. The KYC tiers are calibrated correctly.

**KYC is the biggest drop-off.** About 40% of users who start the Tier 2 verification flow do not complete it. The reason is almost always the utility bill: either it is outdated, or the name does not match. We are working on a smoother flow that accepts more document types.

**Saved beneficiaries are used more than we expected.** Nearly 70% of users who have completed at least one transfer have saved at least one beneficiary. The "Save from receipt" button has become one of the most tapped elements in the entire app.

**PIN resets are rare but urgent.** Fewer than 2% of users have ever requested a PIN reset, but the ones who do are locked out of their accounts until it completes. We streamlined the OTP flow after seeing users refresh the reset page three or four times waiting for the code.

**Nobody reads the blog.** This post is being read by exactly zero users. That is fine. We are writing it for the future.
    `,
  },
];