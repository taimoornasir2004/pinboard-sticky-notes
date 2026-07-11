import NoteCard from "./NoteCard";

export default function NotesGrid({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-20 text-white/35 font-body">
        <p className="text-sm">The board is empty.</p>
        <p className="text-sm">Write your first note above and pin it up.</p>
      </div>
    );
  }

  return (
    <div className="masonry mt-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
