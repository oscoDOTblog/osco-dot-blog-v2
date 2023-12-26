// NextJS Imports
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

// Component Imports
// import CopyToClipboard from '@/components/CopyToClipboard';
import Date from '../components/date';
import Layout, { siteTitle } from '../components/layout';
import NewsletterButton from '@/components/NewsletterButton';

// Library Imports
import { COLLABORATIONS, PROJECTS, RANDOM, SITE_NAME, SITE_TITLE } from '../lib/config';
import { getSortedPostsData } from '../lib/posts';

// Styling Imports
import copyStyles from '../styles/copy.module.css'
import utilStyles from '../styles/utils.module.css';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <div>
      <Layout home>
        <Head>
          <title>{SITE_NAME}</title>
          {/* Plausible Analytics Tracking */}
          <script defer data-domain="osco.blog" src="https://plausible.atemosta.com/js/script.js"></script>
        </Head>
        {/* Intro */}
        <section className={utilStyles.headingMd}>
          <center><h3><i>{SITE_TITLE}</i></h3></center>
        </section>

        {/* Projects */}
        <section className={utilStyles.headingMd}>
          {/* Stuff I'm Working On */}
          <h2>Projects - Stuff I'm Working On</h2>
          {PROJECTS.map(({name, desc, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </Link> - {desc}
            </p>
          ))}
        </section>

        {/* Collaborations */}
        <section className={utilStyles.headingMd}>
          {/* Stuff I'm Working On */}
          <h2>Collaborations - Stuff I'm Helping Make</h2>
          {COLLABORATIONS.map(({name, desc, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </Link> - {desc}
            </p>
          ))}
        </section>

       {/* Collaborations */}
       <section className={utilStyles.headingMd}>
          {/* Stuff I'm Working On */}
          <h2>Random - I literally can't think of a better name lol hmu if you do</h2>
          {RANDOM.map(({name, desc, link}) => (
            <p key={name}>
              <Link href={link}>
                {name}
              </Link> - {desc}
            </p>
          ))}
        </section>

      </Layout>
    </div>
  );
}
