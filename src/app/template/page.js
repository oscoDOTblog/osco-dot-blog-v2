// NextJS Imports
import React from 'react'

// Componen Imports
import Layout from '@/components/layout'

// Styles
import utilStyles from '@/styles/utils.module.css';

// Global Variables
const pageName = "Template"

export const metadata = {
  title: pageName,
}

const Template = () => {
  return (
    <div>
      <Layout>
        <section className={utilStyles.headingMd}>
          <h2>{pageName}</h2>
          <p>TODO: UPDATE HERE</p>
        </section>
      </Layout>
    </div>
  )
}

export default Template
