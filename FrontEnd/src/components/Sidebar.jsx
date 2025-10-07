export default function Sidebar({ notes, onSelectNote }) {
  return (
    <div className="sidebar">
      <h3>Historial de Notas</h3>
      {notes.length === 0 && <p>No hay notas aún.</p>}
      {notes.map((note) => (
        <div key={note.id} className="history-item" onClick={() => onSelectNote(note)}>
          {note.text.length > 30 ? note.text.substring(0, 30) + "..." : note.text}
        </div>
      ))}
    </div>
  );
}
