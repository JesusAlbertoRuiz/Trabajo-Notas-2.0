import { useEffect, useState } from "react";
import { getNotes, createNote, updateNote, deleteNote } from "../api.js";
import "../estilo/estiloNotas.css";

export default function Notas() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [editNote, setEditNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    async function fetchNotes() {
      try {
        setLoading(true);
        const data = await getNotes(userId);
        setNotes(data);
      } catch (err) {
        console.error("Error al obtener notas:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNotes();
  }, [userId]);

 async function handleAddNote() {
    if (!newNote.trim()) return;
    try {
      const note = await createNote(newNote);
      setNotes([note, ...notes]);
      setNewNote("");
    } catch (err) {
      console.error("Error al crear nota:", err);
    }
  }

  async function handleUpdateNote(id) {
    if (!editNote?.text.trim()) return;
    try {
      const updated = await updateNote(id, editNote.text);
      setNotes(notes.map(n => (n.id === id ? updated : n)));
      setEditNote(null);
    } catch (err) {
      console.error("Error al actualizar nota:", err);
    }
  }

  async function handleDeleteNote(id) {
    try {
      await deleteNote(id);
      setNotes(notes.filter(n => n.id !== id));
    } catch (err) {
      console.error("Error al eliminar nota:", err);
    }
  }

  return (
    <div className="container-notes">
      <h2 className="text-center mb-4">Mis Notas</h2>
      <div className="input-group mb-3">
        <input type="text" className="form-control" placeholder="Escribe una nueva nota..." value={newNote} onChange={(e) => setNewNote(e.target.value)}/>
        <button className="btn btn-primary" onClick={handleAddNote}> Agregar </button>
      </div>

      {loading && <p className="text-center">Cargando notas...</p>}

      <div>
        {notes.map((note) => (
          <div key={note.id} className="note-card d-flex justify-content-between align-items-center">
            {editNote?.id === note.id ? (
              <input type="text" className="form-control me-2" value={editNote.text} onChange={(e) => setEditNote({ ...editNote, text: e.target.value })}/>
            ) : (
              <p>{note.text}</p>
            )}
            <div>
              {editNote?.id === note.id ? (
                <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdateNote(note.id)}>Guardar</button>
              ) : (
                <button className="btn btn-warning btn-sm me-2" onClick={() => setEditNote(note)}>Editar</button>
              )}
              <button className="btn btn-danger btn-sm" onClick={() => handleDeleteNote(note.id)}>Eliminar</button>
            </div>
          </div>
        ))}
        {notes.length === 0 && !loading && (
          <p className="text-center text-muted">No tienes notas aún.</p>
        )}
      </div>
    </div>
  );
}
