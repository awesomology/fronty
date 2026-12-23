import { useParams, useNavigate } from 'react-router-dom';
import { useTitle } from '../hooks/title';
import { BLOG_POSTS } from '../data/blogPosts';

import styles from '../styles/BlogPostPage.module.css';

function BlogPostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useTitle(post?.title || 'Post not found');

  if (!post) {
    return (
      <div className={styles.page}>
        <h1>Post not found.</h1>
        <button onClick={() => navigate('/blog')}>← Back to blog</button>
      </div>
    );
  }

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/blog')}>
        ← Back to blog
      </button>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <span className={styles.category}>{post.category}</span>
          <h1>{post.title}</h1>
          <div className={styles.meta}>
            {formatDate(post.date)} · {post.readTime} min read
          </div>
        </header>

        <div className={styles.body}>
          {post.body
            .trim()
            .split('\n\n')
            .map((para, i) => (
              <p key={i}>{para.trim()}</p>
            ))}
        </div>
      </article>

      <footer className={styles.footer}>
        <p>Thanks for reading.</p>
        <button onClick={() => navigate('/blog')} className={styles.primaryBtn}>
          More articles →
        </button>
      </footer>
    </div>
  );
}

export default BlogPostPage;