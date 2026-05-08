import {
  createDanceNote,
  getAllDanceNotes,
  isAdminRequest,
  renderMarkdown,
} from '@/lib/danceNotes';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const notes = await getAllDanceNotes();
    const renderedNotes = searchParams.get('render') === 'html'
      ? await Promise.all(
          notes.map(async (note) => ({
            ...note,
            contentHtml: await renderMarkdown(note.body),
          })),
        )
      : notes;

    return Response.json({ notes: renderedNotes });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    if (!isAdminRequest(request)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const note = await createDanceNote(await request.json());
    return Response.json({ note }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
