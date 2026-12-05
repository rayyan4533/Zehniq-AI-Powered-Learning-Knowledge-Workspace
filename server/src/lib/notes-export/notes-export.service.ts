// Small test service for exercising the PR reviewer bot.
// It converts notes into plain-text exports. It needs no credentials and
// reads no secrets from the environment.

export type ExportNote = {
  id: string;
  title: string;
  body: string;
};

export function formatNoteAsText(note: ExportNote): string {
  const title = note.title.trim() || "Untitled";
  return `${title}\n${"=".repeat(title.length)}\n\n${note.body.trim()}\n`;
}

export function exportNotesAsText(notes: ExportNote[]): string {
  return notes.map(formatNoteAsText).join("\n---\n\n");
}
