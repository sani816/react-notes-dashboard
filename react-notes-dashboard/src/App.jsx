import { useContext } from "react";
import { NotesProvider, NotesContext } from "./context/NotesContext";
import AddNote from "./components/AddNote";
import NotesList from "./components/NotesList";

function Dashboard() {
  const { totalNotes } = useContext(NotesContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes Dashboard</h1>

      <AddNote />

      <p>Total Notes: {totalNotes}</p>

      <NotesList />
    </div>
  );
}

export default function App() {
  return (
    <NotesProvider>
      <Dashboard />
    </NotesProvider>
  );
}