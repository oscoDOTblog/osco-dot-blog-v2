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
import { PROJECTS, SITE_NAME, SITE_TITLE, TGC_LINK } from '../lib/config';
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

        {/* The Grand Challenge */}
        <section className={utilStyles.headingMd}>
        <h2 className={utilStyles.headingLg}>The Grand Challenge</h2>
          <center>
            <Link legacyBehavior href={"https://tgc.atos.to"}>
              <a target="_blank" rel="noopener noreferrer">
                <Image
                  priority
                  src="/images/anim-pix.png"
                  className={utilStyles.borderCircle}
                  height={200}
                  width={200}
                  alt=""
                />
              </a> 
            </Link>
          </center>
          <p>An immersive story about a mysterious virtual reality application where you play as one the last humans being hunted to extinction.</p>
          <Link legacyBehavior href={"https://tgc.atos.to"}>
            <a target="_blank" rel="noopener noreferrer">
              <p>Click here or the image above to start the first chapter of the story.</p>
            </a>
          </Link>
          <p>You can play on mobile, desktop, and in virtual reality!</p>
        </section>

        {/* Podcast */}
        <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
          <h2 className={utilStyles.headingLg}>Latest oscoDOTblog Episodes</h2>
          <center>
            <Image
              priority
              src="/images/lord.jpg"
              className={utilStyles.borderCircle}
              height={200}
              width={200}
              alt=""
            />
          </center>
          <p>A podcast series where I discuss topics revolving around anime, decentralization, and virtual reality while exploring the fascinating lives of my amazing friends</p>
          <ul className={utilStyles.list}>
            {allPostsData.map(({ id, date, title }) => (
              <li className={utilStyles.listItem} key={id}>
                <Link href={`/posts/${id}`}>{title}</Link>
                <br />
                <small className={utilStyles.lightText}>
                  <Date dateString={date} />
                </small>
              </li>
            ))}
          </ul>
        </section>

        {/* Intro + Projects */}
        <section className={utilStyles.headingMd}>
          {/* Stuff I'm Working On */}
          <h2>The Neighborhood</h2>
          <center>
            <Image
              priority
              src="/images/profile.jpg"
              className={utilStyles.borderCircle}
              height={200}
              width={200}
              alt=""
            />
          </center>
          {PROJECTS.map(({name, desc, link}) => (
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
