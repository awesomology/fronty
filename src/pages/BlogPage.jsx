import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import styles from '../styles/BlogPage.module.css';

// Later you'll fetch these from /api/blog/. For now, hardcoded.
const POSTS = [
  {
    slug: 'how-we-secure-your-money',
    title: 'How we secure your money: a look inside our architecture',
    excerpt:
      'Bank-grade encryption, atomic transfers, and OTP verification. Here is exactly how Gordon\'s Ledger protects every dollar that moves through the system.',
    category: 'Engineering',
    date: '2026-11-28',
    readTime: 8,
    featured: true,
  },
  {
    slug: 'introducing-saved-beneficiaries',
    title: 'Introducing saved beneficiaries',
    excerpt:
      'Save recipients from your transaction receipts and send money with a single tap. No more typing 10-digit account numbers.',
    category: 'Product',
    date: '2026-11-15',
    readTime: 4,
  },
  {
    slug: 'understanding-kyc-tiers',
    title: 'Understanding KYC tiers: why we ask for your ID',
    excerpt:
      'Verification tiers unlock higher transaction limits. Here is what each tier means, what documents you need, and how long approval takes.',
    category: 'Guides',
    date: '2026-11-02',
    readTime: 6,
  },
  {
    slug: 'the-case-for-instant-transfers',
    title: 'The case for instant transfers',
    excerpt:
      'Why should a transfer take 24 hours in 2026? We believe it should take seconds — and here is how we made that possible.',
    category: 'Opinion',
    date: '2026-10-20',
    readTime: 5,
  },
  {
    slug: 'what-we-learned-from-500-users',
    title: 'What we learned from our first 500 users',
    excerpt:
      'Real feedback, surprising usage patterns, and the features we never expected to build. A retrospective on the first three months.',
    category: 'Company',
    date: '2026-10-05',
    readTime: 7,
  },
];

function BlogPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [emailMsg, setEmailMsg] = useState();
  useTitle("Blog");

  const featured = POSTS.find((p) => p.featured);
  const rest = POSTS.filter((p) => !p.featured);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className={styles.page}>
        <button onClick={() => navigate('/')}>{"<"} HOME</button>
      <header className={styles.header}>
        <span className={styles.kicker}>BLOG</span>
        <h1>Ideas, updates, and deep dives.</h1>
        <p>
          Writing from the team building Gordon's Ledger — about money,
          engineering, and the future of banking.
        </p>
      </header>

      {/* Featured post */}
      {featured && (
        <article
          className={styles.featured}
          onClick={() => navigate(`/blog/${featured.slug}`)}
        >
          <div className={styles.featuredMeta}>
            <span className={styles.category}>{featured.category}</span>
            <span className={styles.meta}>
              {formatDate(featured.date)} · {featured.readTime} min read
            </span>
          </div>
          <h2>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <span className={styles.readMore}>Read article →</span>
        </article>
      )}

      {/* Post list */}
      <section className={styles.list}>
        {rest.map((post) => (
          <article
            key={post.slug}
            className={styles.row}
            onClick={() => navigate(`/blog/${post.slug}`)}
          >
            <div className={styles.rowLeft}>
              <span className={styles.category}>{post.category}</span>
              <span className={styles.meta}>{formatDate(post.date)}</span>
            </div>
            <div className={styles.rowRight}>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <span className={styles.readMore}>Read article →</span>
            </div>
          </article>
        ))}
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h2>Get new posts in your inbox.</h2>
        <p>No spam. Unsubscribe anytime.</p>
        <form
          className={styles.subscribeForm}
          onSubmit={(e) => {
            e.preventDefault();
            setEmail("")
            setEmailMsg("Thanks for subscribing.")
          }}
        >
          <input type="email" placeholder="you@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit">Subscribe</button>
          {emailMsg && <p>{emailMsg}</p>}
        </form>
      </section>
    </div>
  );
}

export default BlogPage;