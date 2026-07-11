import { useState } from "react";
import PushPin from "./PushPin";

const timeFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export default function NoteCard({ note, onDelete }) {
  const [isExiting, setIsExiting] = useState(false);

  const handleDelete = () => {
    setIsExiting(true);
    // Let the pop-out animation play before it actually leaves the list.
    setTimeout(() => onDelete(note.id), 260);
  };

  return (
    <div
      className={`masonry-item group relative ${isExiting ? "note-exit" : "note-enter"}`}
      style={{ "--rot": `${note.rotation}deg` }}
    >
      <div
        className="relative px-5 pt-7 pb-4 shadow-[0_10px_18px_rgba(0,0,0,0.35)] transition-all duration-200 ease-out group-hover:shadow-[0_16px_26px_rgba(0,0,0,0.45)] group-hover:-translate-y-1"
        style={{
          backgroundColor: note.color.paper,
          transform: `rotate(${note.rotation}deg)`,
          transformOrigin: "top center",
        }}
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <PushPin color={note.color.pin} />
        </div>

        <button
          onClick={handleDelete}
          aria-label="Delete note"
          className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-ink/50 opacity-0 group-hover:opacity-100 hover:bg-black/10 hover:text-ink transition-opacity duration-150 font-body text-sm"
        >
          ✕
        </button>

        <p className="font-hand text-2xl leading-snug text-ink whitespace-pre-wrap break-words pr-2">
          {note.text}
        </p>

        <p className="font-mono text-[10px] tracking-wide text-ink/50 mt-3">
          {timeFormatter.format(new Date(note.createdAt))}
        </p>
      </div>
    </div>
  );
}
