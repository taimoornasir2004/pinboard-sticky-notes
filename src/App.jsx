import { useLocalStorage } from "./hooks/useLocalStorage";
import { randomPaletteEntry, randomRotation } from "./palette";
import Composer from "./components/Composer";
import NotesGrid from "./components/NotesGrid";

export default function App() {
  const [notes, setNotes] = useLocalStorage();

  const addNote = (text, color) => {
    const newNote = {
      id: crypto.randomUUID(),
      text,
      color: color || randomPaletteEntry(),
      rotation: randomRotation(),
      createdAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen px-4 sm:px-8 py-10">
      <header className="text-center mb-8">
        <h1 className="font-hand text-5xl sm:text-6xl text-paper-lemon">Pinboard</h1>
        <p className="font-body text-white/40 text-sm mt-1">
          Short reminders, pinned up and saved right here in your browser.
        </p>
      </header>

      <Composer onAdd={addNote} />

      <main className="max-w-6xl mx-auto mt-10">
        <NotesGrid notes={notes} onDelete={deleteNote} />
      </main>
    </div>
  );
}
