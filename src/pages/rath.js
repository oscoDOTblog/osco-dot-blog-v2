import Head from "next/head";
import Image from "next/image";
import Layout from "@/components/layout";
import { RATH } from "@/lib/config";
import utilStyles from "../styles/utils.module.css";

const pageTitle = "Rath";

export default function RathPage() {
  return (
    <Layout>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <section className={utilStyles.headingMd}>
        <h2 className={utilStyles.headingLg}>{pageTitle}</h2>
        <div className={utilStyles.projectGrid}>
          {RATH.map((project) => (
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
    </Layout>
  );
}
