import { createContext, useState, useEffect, useMemo } from "react";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // useMemo for total notes
  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  const addNote = (text) => {
    if (!text.trim()) return;

    const newNote = {
      id: Date.now(),
      text,
    };

    setNotes([...notes, newNote]);
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, totalNotes }}>
      {children}
    </NotesContext.Provider>
  );
};