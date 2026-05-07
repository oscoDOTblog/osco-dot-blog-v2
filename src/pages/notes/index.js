import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/layout';
import styles from '@/styles/danceNotes.module.css';
import utilStyles from '@/styles/utils.module.css';

export default function NotesIndex() {
  return (
    <Layout>
      <Head>
        <title>Notes</title>
      </Head>
      <section className={styles.pageHeader}>
        <p className={styles.kicker}>Notes</p>
        <h1 className={utilStyles.headingXl}>Table of Contents</h1>
      </section>
      <section className={styles.noteList}>
        <Link className={styles.noteCard} href="/notes/dance">
          <h2 className={styles.noteTitle}>Dance Notes</h2>
          <p className={styles.meta}>Training ideas, movement reminders, and practice logs.</p>
        </Link>
      </section>
    </Layout>
  );
}
