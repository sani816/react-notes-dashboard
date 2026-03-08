import { useState, useContext, useRef, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";

export default function AddNote() {
  const [note, setNote] = useState("");
  const { addNote } = useContext(NotesContext);

  const inputRef = useRef(null);

  // focus input on load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    addNote(note);
    setNote("");
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note..."
      />

      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
}