"use client";

import { LogOut, Plus, Save, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import Layout from '@/components/layout';
import styles from '@/styles/danceNotes.module.css';
import utilStyles from '@/styles/utils.module.css';

const ARGO_ADMIN_STORAGE_KEY = 'argoAdminPassword';

const emptyNote = {
  title: '',
  slug: '',
  date: '',
  style: '',
  body: '',
};

function noteToForm(note) {
  return {
    title: note.title || '',
    slug: note.slug || '',
    date: note.date || '',
    style: note.style || '',
    body: note.body || '',
  };
}

export default function ArgoAdmin() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [notes, setNotes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(emptyNote);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const savedPassword =
      window.localStorage.getItem(ARGO_ADMIN_STORAGE_KEY) ||
      window.sessionStorage.getItem('danceNotesPassword');

    if (savedPassword) {
      window.localStorage.setItem(ARGO_ADMIN_STORAGE_KEY, savedPassword);
      window.sessionStorage.removeItem('danceNotesPassword');
      setPassword(savedPassword);
      setIsUnlocked(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (isUnlocked) {
      loadNotes();
    }
  }, [isUnlocked]);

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

  async function loadNotes() {
    setError('');
    setIsLoadingNotes(true);

    try {
      const response = await fetch('/api/dance-notes');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Could not load notes.');
      }

      setNotes(data.notes);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoadingNotes(false);
    }
  }

  function unlock(event) {
    event.preventDefault();
    window.localStorage.setItem(ARGO_ADMIN_STORAGE_KEY, password);
    window.sessionStorage.removeItem('danceNotesPassword');
    setIsUnlocked(true);
  }

  function logout() {
    window.localStorage.removeItem(ARGO_ADMIN_STORAGE_KEY);
    window.sessionStorage.removeItem('danceNotesPassword');
    setPassword('');
    setIsUnlocked(false);
    setNotes([]);
    setSelectedId(null);
    setForm(emptyNote);
    setIsEditorOpen(false);
    setIsDeleteConfirmOpen(false);
    setQuery('');
    setMessage('');
    setError('');
  }

  function startNewNote() {
    setSelectedId(null);
    setForm(emptyNote);
    setIsEditorOpen(true);
    setMessage('');
    setError('');
  }

  function editNote(note) {
    setSelectedId(note._id);
    setForm(noteToForm(note));
    setIsEditorOpen(true);
    setMessage('');
    setError('');
  }

  function closeEditor() {
    setIsEditorOpen(false);
    setIsDeleteConfirmOpen(false);
    setSelectedId(null);
    setForm(emptyNote);
    setError('');
  }

  function openDeleteConfirm() {
    setIsDeleteConfirmOpen(true);
    setError('');
  }

  function closeDeleteConfirm() {
    if (isDeleting) {
      return;
    }

    setIsDeleteConfirmOpen(false);
  }

  async function saveNote(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    setIsSaving(true);

    try {
      const response = await fetch(
        selectedId ? `/api/dance-notes/${selectedId}` : '/api/dance-notes',
        {
          method: selectedId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': password,
          },
          body: JSON.stringify(form),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Could not save note.');
      }

      setMessage('Saved.');
      setSelectedId(data.note._id);
      setForm(noteToForm(data.note));
      await loadNotes();
      setIsEditorOpen(false);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteSelectedNote() {
    if (!selectedId || isDeleting) {
      return;
    }

    setMessage('');
    setError('');
    setIsDeleting(true);

    try {
      const response = await fetch(`/api/dance-notes/${selectedId}`, {
        method: 'DELETE',
        headers: {
          'x-admin-password': password,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Could not delete note.');
      }

      setIsDeleteConfirmOpen(false);
      closeEditor();
      setMessage('Deleted.');
      await loadNotes();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setIsDeleting(false);
    }
  }

  if (!isUnlocked) {
    return (
      <Layout>
        <section className={styles.panel}>
          <h1 className={utilStyles.headingXl}>Argo</h1>
          <form className={styles.formGrid} onSubmit={unlock}>
            <input
              className={styles.input}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Admin password"
              type="password"
              value={password}
            />
            <button className={styles.button} type="submit">
              Unlock
            </button>
          </form>
        </section>
      </Layout>
    );
  }

  return (
    <Layout wide>
      <div className={styles.adminShell}>
        <section className={styles.pageHeader}>
          <div className={styles.pageHeaderRow}>
            <div>
              <p className={styles.kicker}>Argo</p>
              <h1 className={utilStyles.headingXl}>Dance Notes Admin</h1>
            </div>
            <button className={styles.secondaryButton} onClick={logout} type="button">
              <LogOut aria-hidden="true" size={16} /> Log out
            </button>
          </div>
        </section>

        <div className={styles.toolbar}>
          <div className={styles.adminSearch}>
            <Search
              aria-hidden="true"
              size={18}
              style={{ left: '0.75rem', position: 'absolute', top: '0.85rem' }}
            />
            <input
              className={styles.searchInput}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes"
              style={{ paddingLeft: '2.25rem' }}
              value={query}
            />
          </div>
          <button className={styles.secondaryButton} onClick={startNewNote} type="button">
            <Plus aria-hidden="true" size={16} /> New
          </button>
        </div>

        {message && <p>{message}</p>}

        <section className={styles.dashboard}>
          {isLoadingNotes && (
            <div className={styles.loadingState}>
              <span className={styles.darkSpinner} aria-hidden="true" />
              Loading notes
            </div>
          )}
          {!isLoadingNotes && error && !isEditorOpen && <p className={styles.error}>{error}</p>}
          <div className={styles.noteList}>
            {!isLoadingNotes && filteredNotes.map((note) => (
              <button
                className={styles.noteCard}
                key={note._id}
                onClick={() => editNote(note)}
                type="button"
              >
                <h3 className={styles.noteTitle}>{note.title}</h3>
                <p className={styles.meta}>
                  {[note.date, note.style].filter(Boolean).join(' · ')}
                </p>
                <p>{note.body.slice(0, 150)}{note.body.length > 150 ? '...' : ''}</p>
              </button>
            ))}
          </div>
        </section>

        {isEditorOpen && (
          <div className={styles.modalOverlay}>
            <section className={styles.modal} role="dialog" aria-modal="true">
              <div className={styles.modalHeader}>
                <h2 className={styles.noteTitle}>
                  {selectedId ? 'Edit Note' : 'New Note'}
                </h2>
                <button
                  aria-label="Close note editor"
                  className={styles.iconButton}
                  disabled={isSaving}
                  onClick={closeEditor}
                  type="button"
                >
                  <X aria-hidden="true" size={18} />
                </button>
              </div>
              <form className={styles.formGrid} onSubmit={saveNote}>
                <input
                  className={styles.input}
                  disabled={isSaving}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  placeholder="Title"
                  value={form.title}
                />
                <input
                  className={styles.input}
                  disabled={isSaving}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                  type="date"
                  value={form.date}
                />
                <input
                  className={styles.input}
                  disabled={isSaving}
                  onChange={(event) => setForm({ ...form, style: event.target.value })}
                  placeholder="Style"
                  value={form.style}
                />
                <textarea
                  className={styles.textarea}
                  disabled={isSaving}
                  onChange={(event) => setForm({ ...form, body: event.target.value })}
                  placeholder="Markdown note"
                  value={form.body}
                />
                <div className={styles.buttonRow}>
                  <button className={styles.button} disabled={isSaving} type="submit">
                    {isSaving ? (
                      <>
                        <span className={styles.spinner} aria-hidden="true" /> Saving
                      </>
                    ) : (
                      <>
                        <Save aria-hidden="true" size={16} /> Save
                      </>
                    )}
                  </button>
                  {selectedId && (
                    <button
                      className={styles.dangerButton}
                      disabled={isSaving || isDeleting}
                      onClick={openDeleteConfirm}
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={16} /> Delete
                    </button>
                  )}
                  <button
                    className={styles.secondaryButton}
                    disabled={isSaving}
                    onClick={closeEditor}
                    type="button"
                  >
                    Close
                  </button>
                </div>
              </form>
              {error && <p className={styles.error}>{error}</p>}
            </section>
          </div>
        )}

        {isDeleteConfirmOpen && (
          <div className={styles.confirmOverlay}>
            <section
              aria-labelledby="delete-confirm-title"
              className={styles.confirmModal}
              role="alertdialog"
              aria-modal="true"
            >
              <h2 className={styles.noteTitle} id="delete-confirm-title">
                Delete note?
              </h2>
              <p className={styles.confirmMessage}>
                {form.title
                  ? `“${form.title}” will be permanently deleted. This cannot be undone.`
                  : 'This note will be permanently deleted. This cannot be undone.'}
              </p>
              <div className={styles.buttonRow}>
                <button
                  className={styles.dangerButton}
                  disabled={isDeleting}
                  onClick={deleteSelectedNote}
                  type="button"
                >
                  {isDeleting ? (
                    <>
                      <span className={styles.darkSpinner} aria-hidden="true" /> Deleting
                    </>
                  ) : (
                    <>
                      <Trash2 aria-hidden="true" size={16} /> Delete
                    </>
                  )}
                </button>
                <button
                  className={styles.secondaryButton}
                  disabled={isDeleting}
                  onClick={closeDeleteConfirm}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </Layout>
  );
}
