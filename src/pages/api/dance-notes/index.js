import {
  createDanceNote,
  getAllDanceNotes,
  isAdminRequest,
  renderMarkdown,
} from '@/lib/danceNotes';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const notes = await getAllDanceNotes();
      const renderedNotes = req.query.render === 'html'
        ? await Promise.all(
            notes.map(async (note) => ({
              ...note,
              contentHtml: await renderMarkdown(note.body),
            })),
          )
        : notes;

      return res.status(200).json({ notes: renderedNotes });
    }

    if (req.method === 'POST') {
      if (!isAdminRequest(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const note = await createDanceNote(req.body);
      return res.status(201).json({ note });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}
