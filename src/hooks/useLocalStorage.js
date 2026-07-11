import { useEffect, useState } from "react";

const STORAGE_KEY = "pinboard.notes.v1";

export function useLocalStorage() {
  const [notes, setNotes] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error("Couldn't read saved notes:", err);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (err) {
      console.error("Couldn't save notes:", err);
    }
  }, [notes]);

  return [notes, setNotes];
}
