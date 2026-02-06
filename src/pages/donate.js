import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Layout from '@/components/layout';
import utilStyles from '@/styles/utils.module.css';
import donateStyles from '@/styles/donate.module.css';

const PAGE_TITLE = 'Donate / Free stuff';

export async function getStaticProps() {
  // Load donate items from JSON (bundled at build time)
  const donateItems = require('@/data/donate-items.json');
  return {
    props: {
      donateItems: Array.isArray(donateItems) ? donateItems : [],
    },
  };
}

export default function Donate({ donateItems }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    desiredItems: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/donate-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', phone: '', desiredItems: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Layout>
        <Head>
          <title>{PAGE_TITLE}</title>
        </Head>
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>{PAGE_TITLE}</h2>
          <p className={utilStyles.lightText}>
            Items available for donation. Use the form at the bottom to tell us your name, phone, and which items you want.
          </p>

          <div className={utilStyles.projectGrid}>
            {donateItems.length === 0 ? (
              <p className={utilStyles.lightText}>No items listed yet. Check back later.</p>
            ) : (
              donateItems.map((item, index) => (
                <div key={index} className={utilStyles.projectCard}>
                  {item.imageUrl ? (
                    <div className={utilStyles.imageWrapper}>
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={300}
                        height={200}
                        layout="responsive"
                      />
                    </div>
                  ) : (
                    <div className={donateStyles.imagePlaceholder}>No image</div>
                  )}
                  <h3>{item.name}</h3>
                  {item.notes && <p className={utilStyles.lightText}>{item.notes}</p>}
                </div>
              ))
            )}
          </div>

          <section className={donateStyles.formSection}>
            <h3 className={donateStyles.formTitle}>Request items</h3>
            <p className={donateStyles.formSubtitle}>
              Enter your name, phone number, and which items you&apos;re interested in.
            </p>
            <form className={donateStyles.form} onSubmit={handleSubmit}>
              <div className={donateStyles.inputGroup}>
                <label className={donateStyles.label} htmlFor="donate-name">
                  Your name
                </label>
                <input
                  id="donate-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={donateStyles.input}
                  required
                />
              </div>
              <div className={donateStyles.inputGroup}>
                <label className={donateStyles.label} htmlFor="donate-phone">
                  Phone number
                </label>
                <input
                  id="donate-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={donateStyles.input}
                  required
                />
              </div>
              <div className={donateStyles.inputGroup}>
                <label className={donateStyles.label} htmlFor="donate-items">
                  Desired items
                </label>
                <textarea
                  id="donate-items"
                  name="desiredItems"
                  value={formData.desiredItems}
                  onChange={handleInputChange}
                  className={donateStyles.textarea}
                  placeholder="e.g. Desk, Office Chair"
                  required
                />
              </div>
              <button
                type="submit"
                className={donateStyles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className={donateStyles.spinner} />
                    Sending…
                  </>
                ) : (
                  'Send request'
                )}
              </button>
            </form>

            {error && <div className={donateStyles.errorMessage}>{error}</div>}
            {isSubmitted && (
              <div className={donateStyles.successMessage}>
                Thanks! We&apos;ll get back to you soon.
              </div>
            )}
          </section>
        </section>
      </Layout>
    </div>
  );
}
