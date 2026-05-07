import Head from 'next/head';
import { Search, Shuffle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Layout from '@/components/layout';
import styles from '@/styles/danceNotes.module.css';
import utilStyles from '@/styles/utils.module.css';

export default function DanceNotes() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState('');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipKey, setFlashcardFlipKey] = useState(0);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadNotes() {
      setError('');
      setIsLoadingNotes(true);

      try {
        const response = await fetch('/api/dance-notes?render=html');
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Could not load dance notes.');
        }

        setNotes(data.notes);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoadingNotes(false);
      }
    }

    loadNotes();
  }, []);

  const filteredNotes = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();

    if (!normalizedQuery) {
      return notes;
    }

    return notes.filter((note) => {
      const haystack = [
        note.title,
        note.body,
        note.style,
        note.category,
        note.movement,
        note.difficulty,
        note.source,
        ...(note.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [notes, query]);

  const flashcard = notes[flashcardIndex % Math.max(notes.length, 1)];

  function shuffleFlashcard() {
    if (notes.length < 2) {
      return;
    }

    let nextIndex = Math.floor(Math.random() * notes.length);

    if (nextIndex === flashcardIndex) {
      nextIndex = (nextIndex + 1) % notes.length;
    }

    setFlashcardIndex(nextIndex);
    setFlashcardFlipKey((key) => key + 1);
  }

  return (
    <Layout>
      <Head>
        <title>Dance Notes</title>
      </Head>
      <section className={styles.pageHeader}>
        <p className={styles.kicker}>Notes</p>
        <h1 className={utilStyles.headingXl}>Dance Notes</h1>
      </section>

      {isLoadingNotes && (
        <div className={styles.loadingState}>
          <span className={styles.darkSpinner} aria-hidden="true" />
          Loading dance notes
        </div>
      )}

      {!isLoadingNotes && error && <p className={styles.error}>{error}</p>}

      {!isLoadingNotes && flashcard && (
        <section className={styles.flashcard}>
          <p className={styles.kicker}>Flashcard</p>
          <div className={styles.flashcardPerspective}>
            <article className={styles.flashcardFlipInner} key={flashcardFlipKey}>
              <div className={styles.flashcardFace}>
                <h2 className={styles.noteTitle}>{flashcard.title}</h2>
                <p className={styles.meta}>
                  {[flashcard.date, flashcard.style, flashcard.category, flashcard.movement, flashcard.difficulty]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <div
                  className={styles.body}
                  dangerouslySetInnerHTML={{ __html: flashcard.contentHtml }}
                />
              </div>
            </article>
          </div>
          <button className={styles.secondaryButton} onClick={shuffleFlashcard} type="button">
            <Shuffle aria-hidden="true" size={16} /> Random
          </button>
        </section>
      )}

      {!isLoadingNotes && (
        <div className={styles.toolbar}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              aria-hidden="true"
              size={18}
              style={{ left: '0.75rem', position: 'absolute', top: '0.85rem' }}
            />
            <input
              className={styles.searchInput}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search dance notes"
              style={{ paddingLeft: '2.25rem' }}
              value={query}
            />
          </div>
        </div>
      )}

      {!isLoadingNotes && (
        <section className={styles.timeline}>
          {filteredNotes.map((note) => (
            <article className={styles.timelineItem} key={note._id}>
              <h2 className={styles.noteTitle}>{note.title}</h2>
              <p className={styles.meta}>
                {[note.date, note.style, note.category, note.movement, note.difficulty]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              {note.tags?.length > 0 && (
                <div className={styles.tagList}>
                  {note.tags.map((tag) => (
                    <span className={styles.tag} key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div
                className={styles.body}
                dangerouslySetInnerHTML={{ __html: note.contentHtml }}
              />
            </article>
          ))}
        </section>
      )}

      {!isLoadingNotes && !error && filteredNotes.length === 0 && <p>No dance notes yet.</p>}
    </Layout>
  );
}
