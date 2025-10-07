import { useEffect, useState } from "react";
import { getNotes, createNote, updateNote, deleteNote, uploadNoteFile } from "../api.js";
import "../estilo/EstiloNotas.css";
import NoteEditor from "../components/NoteEditor.jsx";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [msg, setMsg] = useState(null);
  const [fileToUpload, setFileToUpload] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); 

  function showMsg(type, text) {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  }

  async function fetchNotes() {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error getNotes:", err);
      showMsg("danger", err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchNotes(); }, []);

  function handleCreate() {
    setSelectedNote({ id: null, text: "", attachment: null });
    setFileToUpload(null);
  }

  async function handleSave() {
    if (!selectedNote) return showMsg("danger", "Primero crea o selecciona una nota.");
    try {
      let updatedNote;
      if (!selectedNote.id) {
        updatedNote = await createNote(selectedNote.text);
        setNotes([updatedNote, ...notes]);
      } else {
        updatedNote = await updateNote(selectedNote.id, selectedNote.text);
        setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
      }
      setSelectedNote(updatedNote);
      showMsg("success", `Nota ${!selectedNote.id ? "creada" : "actualizada"} correctamente`);
    } catch (err) {
      console.error("Error handleSave:", err);
      showMsg("danger", err.message);
    }
  }

  async function handleDelete() {
    if (!selectedNote?.id) return showMsg("danger", "Selecciona una nota guardada para eliminar.");
    try {
      await deleteNote(selectedNote.id);
      setNotes(notes.filter(n => n.id !== selectedNote.id));
      setSelectedNote(null);
      showMsg("success", "Nota eliminada correctamente");
    } catch (err) {
      console.error("Error handleDelete:", err);
      showMsg("danger", err.message);
    }
  }

  async function handleUpload(file) {
    if (!selectedNote?.id) return showMsg("danger", "Guarda la nota primero antes de subir un archivo.");
    if (!file) return showMsg("danger", "Selecciona un archivo.");
    try {
      showMsg("info", "Subiendo archivo...");
      const updatedNote = await uploadNoteFile(selectedNote.id, file);
      setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
      setSelectedNote(updatedNote);
      showMsg("success", `Archivo "${file.name}" subido correctamente`);
    } catch (err) {
      console.error("Error handleUpload:", err);
      showMsg("danger", err.message);
    }
  }

  function selectNote(note) {
    setSelectedNote(note);
    setFileToUpload(null);
    setSidebarOpen(false); 
  }

  return (
    <div className="notes-layout">
      <nav className="top-bar">
        <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
        <div className="top-buttons">
          <button onClick={handleCreate}>Crear</button>
          <button onClick={handleSave}>Guardar</button>
          <button onClick={handleDelete}>Eliminar</button>
          <label>
            Adjuntar archivo
            <input type="file" hidden onChange={e => setFileToUpload(e.target.files?.[0])} />
          </label>
          <button onClick={() => handleUpload(fileToUpload)}>Subir archivo</button>
        </div>
      </nav>
      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}
      <div className="main-content">
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <h6>Historial</h6>
          {loading && <p>Cargando...</p>}
          <ul>
            {notes.map(n => (
              <li key={n.id} className={selectedNote?.id === n.id ? "active" : ""} onClick={() => selectNote(n)}>
                {n.text?.slice(0, 60) || "Nota vacía"}
                {n.attachment && <span className="badge">📎</span>}
              </li>
            ))}
          </ul>
        </aside>
        <main className="editor">
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              onSave={({ text }) => setSelectedNote({ ...selectedNote, text })}
              onCancel={() => setSelectedNote(null)}
            />
          ) : <p>Selecciona una nota o crea una nueva.</p>}
          {selectedNote?.attachment && (
            <div className="mt-2">
              <strong>Adjunto: </strong>
              <a href={`http://127.0.0.1:8000${selectedNote.attachment}`} target="_blank" rel="noreferrer">
                {selectedNote.attachment.split("/").pop()}
              </a>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
