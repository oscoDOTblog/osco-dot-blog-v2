// NextJS Imports
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

// Component Imports
// import CopyToClipboard from '@/components/CopyToClipboard';
import Date from '../components/date';
import Layout, { siteTitle } from '../components/layout';

// Library Imports
import { COOL_STUFF, DONATIONS, DONATE_URL, PROJECTS, SITE_ABOUT, SITE_TITLE, SOCIALS } from '../lib/config';
import { getSortedPostsData } from '../lib/posts';

// Styling Imports
import buttonStyles from '../styles/Button.module.css';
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
          <title>{siteTitle}</title>
          {/* Plausible Analytics Tracking */}
          <script defer data-domain="osco.blog" src="https://plausible.atemosta.com/js/script.js"></script>
        </Head>

        {/* Intro + Projects */}
        <section className={utilStyles.headingMd}>
          {/* Intro */}
          <center><h3><i>{SITE_TITLE}</i></h3></center>
          <center><h4>{SITE_ABOUT}</h4></center>
          {/* Fancy Button! */}
          <center>
            <Link href="https://news.osco.blog" passHref>
              <button className={buttonStyles.button}>
                Sign Up for My Monthly Newsletter Here!!!
              </button>
            </Link>
          </center>
          {/* Stuff I'm Working On */}
          <h2>Stuff I'm Working On</h2>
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
        {/* Stuff I Support */}
        {/* TODO */}
        {/* <section className={utilStyles.headingMd}>
          <h2>Stuff I Support</h2>
          <p>Coming soon...</p>
          {PROJECTS.map(({name, desc, link}) => (
            <p key={name}>
              <Link href={link}>{name}</Link> - {desc}
            </p>
          ))}
        </section> */}

        {/* Stuff To Support Me! */}
        {/* TODO */}
        {/* <section className={utilStyles.headingMd}>
          <h2>Stuff To Support Me!</h2>
          {DONATIONS.map(({name, desc, link}) => (
            <p key={name}>
              <Link href={link}>{name}</Link> - {desc}
            </p>
          ))}
          <h3>The Cool Stuff In Question</h3>
          {COOL_STUFF.map((stuff) => (
            <li key={stuff}>
              {stuff}
            </li>
          ))}
            <p>If you send a donation with Bitcoin or Monero, send me an email at <b><i>osco+gigachad@osco.blog</i></b></p>
            <p><i>If you pay in cryptocurrency, you can get the same benefits but for 50% off! I really believe this technology will overcome fiat in the near future.</i></p>
        </section> */}

        {/* Most Recent Supporters */}
        {/* TODO */}

        {/* Socials */}
        <section className={utilStyles.headingMd}>
          <h2>Places I Hang Out</h2>
          {SOCIALS.map(({name, desc, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a> 
              </Link> - <b>{desc}</b>
              {/* <CopyToClipboard className={copyStyles} text={desc} /> */}
            </p>
          ))}
        </section>

        {/* Blog */}
        <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
          <h2 className={utilStyles.headingLg}>Latest Blog Posts</h2>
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

        <section className={utilStyles.headingMd}>
        <h2>Donations</h2>
          <p>
            If you want to 
            <Link legacyBehavior href={"https://invidious.waifu.bond/watch?v=U9OQAySv184"}>
              <a target="_blank" rel="noopener noreferrer">
                {" toss a coin to your witcher"}
              </a> 
            </Link>
            {", considering doing so here -> "}
            <Link legacyBehavior href={DONATE_URL}>
                <a target="_blank" rel="noopener noreferrer">
                  {DONATE_URL}
                </a> 
            </Link>
          </p>
        </section>
        {/* Random Picture Archive */}
        {/* TODO */}
      </Layout>
    </div>
  );
}
