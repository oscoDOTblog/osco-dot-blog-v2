import Image from 'next/image';
import styles from '../styles/layout.module.css';
import utilStyles from '../styles/utils.module.css';
import Link from 'next/link';
import { SITE_NAME, SITE_TITLE } from '@/lib/config';
import { bgWrap } from '../styles/bg.module.css';

const name = SITE_NAME;
export const siteTitle = SITE_TITLE;

export default function Layout({ children, home, wide }) {
  return (
    <div>
    <div className={bgWrap}>
      <Image
        alt="bg"
        src="/bg/sunset.jpg"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
    </div>
    <div className={`${styles.container} ${wide ? styles.wideContainer : ''}`}>
      <header className={styles.header}>
        {home ? (
          <>
            <Image
              priority
              src="/images/atos-osco2.png"
              className={utilStyles.borderCircle}
              height={144}
              width={144}
              sizes="(max-width: 768px) 96px, 144px"
              alt=""
            />
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
          </>
        ) : (
          <>
            <Link href="/">
              <Image
                priority
                src="/images/atos-osco2.png"
                className={utilStyles.borderCircle}
                height={108}
                width={108}
                sizes="(max-width: 768px) 72px, 108px"
                alt=""
              />
            </Link>
            <h2 className={utilStyles.headingLg}>
              <Link href="/" className={utilStyles.colorInherit}>
                {name}
              </Link>
            </h2>
          </>
        )}
      </header>
      <main>{children}</main>
      {!home}
    </div>
    </div>
  );
}
