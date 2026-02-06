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
  const [expandedItemIndex, setExpandedItemIndex] = useState(null);
  const [selectedIndices, setSelectedIndices] = useState(new Set());
  const [loadedImageIndices, setLoadedImageIndices] = useState(new Set());

  const expandedItem = expandedItemIndex != null ? donateItems[expandedItemIndex] : null;

  const markImageLoaded = (index) => {
    setLoadedImageIndices((prev) => new Set(prev).add(index));
  };

  const toggleItemSelection = (index) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const getItemLabel = (item, index) => `#${index + 1} ${item.name}`;

  React.useEffect(() => {
    const names = Array.from(selectedIndices)
      .sort((a, b) => a - b)
      .map((i) => getItemLabel(donateItems[i], i))
      .join(', ');
    setFormData((prev) => ({ ...prev, desiredItems: names }));
  }, [selectedIndices, donateItems]);

  const closeLightbox = () => setExpandedItemIndex(null);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  };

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
        setSelectedIndices(new Set());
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

  React.useEffect(() => {
    if (expandedItemIndex == null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedItemIndex]);

  return (
    <div>
      <Layout>
        <Head>
          <title>{PAGE_TITLE}</title>
        </Head>
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>{PAGE_TITLE}</h2>
          <p className={utilStyles.lightText}>
            Items available for donation.<br/><br/>
            Use the form at the bottom to let me know your name, phone #, and which items you want.<br/><br/>
            Will have to provide your own transportation and tools to (possibly disassemble and) pick up the items, but happy to help move things from the 2nd floor to your car.
          </p>

          <div className={utilStyles.projectGrid}>
            {donateItems.length === 0 ? (
              <p className={utilStyles.lightText}>No items listed yet. Check back later.</p>
            ) : (
              donateItems.map((item, index) => (
                <div key={index} className={utilStyles.projectCard}>
                  {item.imageUrl ? (
                    <button
                      type="button"
                      className={donateStyles.imageThumb}
                      onClick={() => setExpandedItemIndex(index)}
                      aria-label={`View larger image of ${getItemLabel(item, index)}`}
                    >
                      <div className={donateStyles.imageThumbWrap}>
                        {!loadedImageIndices.has(index) && (
                          <div className={donateStyles.imageLoadingOverlay} aria-hidden="true">
                            <span className={donateStyles.imageLoadingSpinner} />
                          </div>
                        )}
                        <div className={utilStyles.imageWrapper}>
                          <Image
                            src={item.imageUrl}
                            alt={getItemLabel(item, index)}
                            width={300}
                            height={200}
                            layout="responsive"
                            onLoad={() => markImageLoaded(index)}
                          />
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className={donateStyles.imagePlaceholder}>No image</div>
                  )}
                  <h3>{getItemLabel(item, index)}</h3>
                  {item.notes && <p className={utilStyles.lightText}>{item.notes}</p>}
                  <label className={donateStyles.itemSelect}>
                    <input
                      type="checkbox"
                      checked={selectedIndices.has(index)}
                      onChange={() => toggleItemSelection(index)}
                      className={donateStyles.itemCheckbox}
                      aria-label={`Select ${getItemLabel(item, index)}`}
                      />
                    <span className={donateStyles.itemSelectLabel}>I want this</span>
                  </label>
                </div>
              ))
            )}
          </div>

          {expandedItem && expandedItem.imageUrl && (
            <div
              className={donateStyles.lightboxBackdrop}
              onClick={handleBackdropClick}
              role="dialog"
              aria-modal="true"
              aria-label="Enlarged image"
            >
              <div className={donateStyles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className={donateStyles.lightboxClose}
                  onClick={closeLightbox}
                  aria-label="Close"
                >
                  ×
                </button>
                <div className={donateStyles.lightboxImageWrap}>
                  <Image
                    src={expandedItem.imageUrl}
                    alt={expandedItem.name}
                    width={1200}
                    height={800}
                    layout="responsive"
                  />
                </div>
                <div className={donateStyles.lightboxCaption}>
                  <div className={donateStyles.lightboxCaptionName}>{expandedItem.name}</div>
                  {expandedItem.notes && (
                    <div className={donateStyles.lightboxCaptionNotes}>{expandedItem.notes}</div>
                  )}
                </div>
              </div>
            </div>
          )}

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
