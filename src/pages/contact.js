import Link from 'next/link';
import Head from 'next/head';
import Layout from '../components/layout';

const pageName = "Contact"

export default function FirstPost() {
    return (
      <Layout>        
        <Head>
          <title>{pageName}</title>
        </Head>
        <h1>{pageName}</h1>
        <h2>
          <Link href="/">← Back to home</Link>
        </h2>
      </Layout>
    );
  }
  