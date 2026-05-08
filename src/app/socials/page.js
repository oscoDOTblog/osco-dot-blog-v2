// NextJS Imports
import React from 'react'
import Link from 'next/link';

// Componen Imports
import Layout from '@/components/layout'

// Library Imports
import { SOCIALS } from '@/lib/config';

// Styling Imports
import utilStyles from '@/styles/utils.module.css';

// Global Variables
const pageName = "Socials"

export const metadata = {
  title: pageName,
}

const Socials = () => {
  return (
    <div>
      <Layout>
        <section className={utilStyles.headingMd}>
          <h2>{pageName}</h2>
          {SOCIALS.map(({name, username, link}) => (
            <p key={name}>
              <Link legacyBehavior href={link}>
                <a target="_blank" rel="noopener noreferrer">
                  {name}
                </a> 
              </Link> - {username}
            </p>
          ))}
        </section>
      </Layout>
    </div>
  )
}

export default Socials
