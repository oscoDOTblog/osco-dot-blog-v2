import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

// Component Imports
import Date from "@/components/date";
import Layout from "@/components/layout";

// Library Imports
import { COLLABORATIONS, SITE_NAME, SITE_TITLE } from "@/lib/config";
import { getSortedPostsData } from "@/lib/posts";

// Styling Imports
import utilStyles from "@/styles/utils.module.css";

export const metadata = {
  title: SITE_NAME,
};

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <div>
      <Layout home>
        <Script
          data-domain="osco.blog"
          src="https://plausible.atemosta.com/js/script.js"
          strategy="afterInteractive"
        />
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
              <Link href="/projects">Random Things</Link> — a grab-bag of side projects, experiments, and other stuff I made.
            </p>
            <p>
              <a href="https://mix.osco.blog" target="_blank" rel="noopener noreferrer">DTP Mix</a> — my DJ mixes and singles, streamed with live waveforms.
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
                      sizes="(max-width: 768px) 100vw, 300px"
                      style={{ height: 'auto', width: '100%' }}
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
