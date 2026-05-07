// NextJS Imports
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

// Component Imports
import Date from "../components/date";
import Layout, { siteTitle } from "../components/layout";
import NewsletterButton from "@/components/NewsletterButton";
import FooterSocial from "@/components/FooterSocial";

// Library Imports
import {
  COLLABORATIONS,
  // NOTES,
  SITE_NAME,
  SITE_TITLE,
  SOCIALS,
} from "../lib/config";
import { getSortedPostsData } from "../lib/posts";

// Styling Imports
import copyStyles from "../styles/copy.module.css";
import utilStyles from "../styles/utils.module.css";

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
          <script
            defer
            data-domain="osco.blog"
            src="https://plausible.atemosta.com/js/script.js"
          ></script>
        </Head>
        {/* Intro */}
        <section className={utilStyles.headingMd}>
          <center>
            <h3>
              <i>{SITE_TITLE}</i>
            </h3>
          </center>
        </section>

        {/* Current Status */}
        <section className={utilStyles.headingMd}>
          <p>
            I moved to SF to be a founder...
            <br/>
            <br/>
            But stayed in Oakland to be a street dancer!
          </p>
          <p>
            You can check out my current progress at <a href="https://sway.quest">Sway Quest</a>
          </p>
        </section>

        {/* Random Stuff You Might Like */}
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Random Stuff You Might Like</h2>
          {/* Better questions flashcards */}
          <section className={utilStyles.headingMd}>
            <p>
              <Link href="/better-questions">Better Questions</Link> — break the ice with potential homies using fun conversation prompts.
            </p>
            <p>
              <Link href="/notes">Notes</Link> — collected notes and references, starting with dance.
            </p>
          </section>
        </section>

        {/* Collaborations/Projects */}
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Other Stuff I Dabble In</h2>
          <div className={utilStyles.projectGrid}>
            {COLLABORATIONS.map((project) => (
              <a
                href={project.link}
                key={project.name}
                className={utilStyles.projectCard}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.img && (
                  <div className={utilStyles.imageWrapper}>
                    <Image
                      src={project.img}
                      alt={project.name}
                      width={300}
                      height={200}
                      layout="responsive"
                    />
                  </div>
                )}
                <h3>{project.name}</h3>
                <p>{project.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Socials */}
        {/* <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Socials</h2>
          {SOCIALS.map(({name, username, desc, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </Link> - {desc}
            </p>
          ))}
        </section> */}

        {/* Notes */}
        {/* <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Stuff I've Noted</h2>
          {NOTES.map(({name, desc, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </Link> - {desc}
            </p>
          ))}
        </section> */}

        {/* Blog Posts */}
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

        {/* Newsletter */}
        {/* <h4>Wanna stay in touch?</h4>
        <NewsletterButton /> */}
      </Layout>
    </div>
  );
}
