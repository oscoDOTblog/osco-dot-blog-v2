"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import donateItemsData from '@/data/donate-items.json';
import Layout from '@/components/layout';
import utilStyles from '@/styles/utils.module.css';
import donateStyles from '@/styles/donate.module.css';

const PAGE_TITLE = 'Donate / Free stuff';
const getItemLabel = (item, index) => `#${index + 1} ${item.name}`;
const donateItems = Array.isArray(donateItemsData) ? donateItemsData : [];

export default function Donate() {
  const [expandedItemIndex, setExpandedItemIndex] = useState(null);
  const [loadedImageIndices, setLoadedImageIndices] = useState(new Set());

  const expandedItem = expandedItemIndex != null ? donateItems[expandedItemIndex] : null;

  const markImageLoaded = (index) => {
    setLoadedImageIndices((prev) => new Set(prev).add(index));
  };

  const closeLightbox = () => setExpandedItemIndex(null);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeLightbox();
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
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>{PAGE_TITLE}</h2>
          <p className={utilStyles.lightText}>
            Items available for donation.<br/><br/>
            See something you want? Reach out on <a href="https://www.instagram.com/osco.blog/">Instagram</a> with the item number.<br/><br/>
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
                            sizes="(max-width: 768px) 100vw, 300px"
                            style={{ height: 'auto', width: '100%' }}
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
                    sizes="90vw"
                    style={{ height: 'auto', maxHeight: '90vh', width: '100%' }}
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
            <h3 className={donateStyles.formTitle}>Request an item</h3>
            <p className={donateStyles.formSubtitle}>
              Message <a href="https://www.instagram.com/osco.blog/">@osco.blog</a> on Instagram with your name,
              phone number, and the item number you want.
            </p>
          </section>
        </section>
      </Layout>
    </div>
  );
}
