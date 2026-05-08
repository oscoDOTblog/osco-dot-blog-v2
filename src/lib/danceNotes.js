import { ObjectId } from 'mongodb';
import { remark } from 'remark';
import html from 'remark-html';
import { getMongoDb } from './mongodb';

const collectionName = process.env.MONGODB_COLLECTION_DANCENOTES || 'DanceNotes';

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function splitTags(value) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }

  return String(value || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function isAdminRequest(req) {
  const password = process.env.ARGO_PASSWORD;
  const providedPassword =
    typeof req.headers?.get === 'function'
      ? req.headers.get('x-admin-password')
      : req.headers?.['x-admin-password'];

  return Boolean(password && providedPassword && providedPassword === password);
}

export function serializeNote(note) {
  if (!note) {
    return null;
  }

  return {
    ...note,
    _id: note._id.toString(),
    createdAt: note.createdAt ? note.createdAt.toISOString() : null,
    updatedAt: note.updatedAt ? note.updatedAt.toISOString() : null,
  };
}

export function normalizeDanceNote(input) {
  const title = String(input.title || '').trim();
  const body = String(input.body || '').trim();
  const date = String(input.date || '').trim();
  const style = String(input.style || '').trim();
  const tags = splitTags(input.tags);
  const slug = slugify(input.slug || title);

  if (!title) {
    throw new Error('Title is required.');
  }

  if (!body) {
    throw new Error('Body is required.');
  }

  if (!slug) {
    throw new Error('Slug is required.');
  }

  return {
    title,
    slug,
    body,
    date,
    style,
    tags,
  };
}

export async function getDanceNotesCollection() {
  const db = await getMongoDb();
  return db.collection(collectionName);
}

export async function getAllDanceNotes() {
  const collection = await getDanceNotesCollection();
  const notes = await collection
    .find({})
    .sort({ date: -1, updatedAt: -1, title: 1 })
    .toArray();

  return notes.map(serializeNote);
}

export async function getDanceNoteById(id) {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const collection = await getDanceNotesCollection();
  return serializeNote(await collection.findOne({ _id: new ObjectId(id) }));
}

export async function createDanceNote(input) {
  const collection = await getDanceNotesCollection();
  const now = new Date();
  const note = {
    ...normalizeDanceNote(input),
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(note);
  return getDanceNoteById(result.insertedId.toString());
}

export async function updateDanceNote(id, input) {
  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid note id.');
  }

  const collection = await getDanceNotesCollection();
  await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: { ...normalizeDanceNote(input), updatedAt: new Date() },
      $unset: {
        category: '',
        movement: '',
        source: '',
        difficulty: '',
      },
    },
  );

  return getDanceNoteById(id);
}

export async function deleteDanceNote(id) {
  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid note id.');
  }

  const collection = await getDanceNotesCollection();
  await collection.deleteOne({ _id: new ObjectId(id) });
}

export async function renderMarkdown(markdown) {
  const processedContent = await remark().use(html).process(markdown || '');
  return processedContent.toString();
}
