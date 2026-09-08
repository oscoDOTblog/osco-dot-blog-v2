import Link from 'next/link';

import utilStyles from '@/styles/utils.module.css';

export default function PostFooter() {
  return (
    <footer
      className={utilStyles.lightText}
      style={{
        marginTop: '1rem',
        padding: '1rem 0',
        textAlign: 'center',
        fontSize: '0.9rem',
      }}
    >
      Enjoyed this post? <Link href="/socials">Let&apos;s chat about it →</Link>
    </footer>
  );
}
