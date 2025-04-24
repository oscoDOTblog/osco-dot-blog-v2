// NextJS Imports
import React from 'react'
import Head from 'next/head';
import Image from 'next/image';

// Component Imports
import Layout from '@/components/layout'

// Config Import
import { COLLABORATIONS } from '@/lib/config'

// Styles
import utilStyles from '../styles/utils.module.css';

// Global Variables
const pageName = "Projects"

const Template = () => {
  return (
    <div>
      <Layout>
        <Head>
          <title>{pageName}</title>
        </Head>
        <section className={utilStyles.headingMd}>
          <h2>{pageName}</h2>
          <div className={utilStyles.projectGrid}>
            {COLLABORATIONS.map((project, index) => (
              <a href={project.link} key={index} className={utilStyles.projectCard} target="_blank" rel="noopener noreferrer">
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
    </div>
  )
}

export default Template