import {
  deleteDanceNote,
  getDanceNoteById,
  isAdminRequest,
  updateDanceNote,
} from '@/lib/danceNotes';

export default async function handler(req, res) {
  const { id } = req.query;

  try {
    if (req.method === 'GET') {
      const note = await getDanceNoteById(id);

      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }

      return res.status(200).json({ note });
    }

    if (!isAdminRequest(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'PUT') {
      const note = await updateDanceNote(id, req.body);
      return res.status(200).json({ note });
    }

    if (req.method === 'DELETE') {
      await deleteDanceNote(id);
      return res.status(204).end();
    }

    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}
