import { useState, useEffect } from "react";

export default function NoteEditor({ note, onSave, onCancel }) {
  const [text, setText] = useState(note?.text || "");

  useEffect(() => {
    setText(note?.text || "");
  }, [note]);

  return (
    <div className="note-editor">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tu nota aquí..."
        rows={10}
      />
      <div className="editor-actions mt-2">
        <button className="btn btn-success me-2" onClick={() => onSave({ text })}>Guardar</button>
        <button className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}
