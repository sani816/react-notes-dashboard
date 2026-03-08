import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";

export default function NotesList() {
  const { notes } = useContext(NotesContext);
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Notes</h3>

      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            onClick={() => setSelected(note.id)}
            style={{
              cursor: "pointer",
              background: selected === note.id ? "#d3d3d3" : "transparent",
              padding: "5px",
              margin: "5px 0",
            }}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
}