import {
  deleteDanceNote,
  getDanceNoteById,
  isAdminRequest,
  updateDanceNote,
} from '@/lib/danceNotes';

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const note = await getDanceNoteById(id);

    if (!note) {
      return Response.json({ error: 'Note not found' }, { status: 404 });
    }

    return Response.json({ note });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}

export async function PUT(request, { params }) {
  const { id } = await params;

  try {
    if (!isAdminRequest(request)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const note = await updateDanceNote(id, await request.json());
    return Response.json({ note });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;

  try {
    if (!isAdminRequest(request)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await deleteDanceNote(id);
    return new Response(null, { status: 204 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
