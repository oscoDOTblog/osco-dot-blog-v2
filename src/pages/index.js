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

// Global Variables
const blogUrl = "https://blog.osco.blog"
const tgcUrl = "https://tgc.atos.to"
const webxrUrl = "https://www.youtube.com/watch?v=06N43MNBmIQ"

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {

  const ExternalLink = ({ name, url }) => {
    return (
      <Link legacyBehavior href={url}>
        <a target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      </Link>
    );
  };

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
        {/* <section className={utilStyles.headingMd}>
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
        </section> */}

        {/* Intro */}
        <section className={utilStyles.headingMd}>

        <center>
            <Link legacyBehavior href={tgcUrl}>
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

          <p>I'm currently working on <ExternalLink name="The Grand Challenge" url ={tgcUrl} />, an immersive story where you share thoughts and sensations with your virtual reality avatar...</p>
          
          <p>It can be experienced on desktop, mobile, <b>BUT ESPECIALLY</b>, <ExternalLink name="virtual reality web browsers!" url={webxrUrl} /></p>

          <p>I also have a <ExternalLink name="blog" url ={blogUrl} /> with weekly posts about my progress and stories I want to share.</p>

        </section>

        {/* Collaborations */}
        <section className={utilStyles.headingMd}>
          {/* Stuff I'm Working On */}
          <h4>I'm Also Helping Make Some Other Stuff...</h4>
          {COLLABORATIONS.map(({name, desc, link, img}) => (
            <div key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  <Image
                    src={img}
                    alt={name}
                    width={800}
                    height={450}
                  />
                </a>
              </Link>
              <p>
                <Link legacyBehavior href={link}>
                  <a target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </Link> - {desc}
              </p>
            </div>
          ))}
        </section>

      </Layout>
    </div>
  );
}
