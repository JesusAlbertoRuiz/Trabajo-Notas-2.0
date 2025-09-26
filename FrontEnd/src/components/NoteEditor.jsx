import { useState } from "react";
export default function NoteEditor({ note, onSave, onCancel }){
  const [title, setTitle] = useState(note.title||"");
  const [content,setContent] = useState(note.content||"");
  return (
    <div>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Título" />
      <textarea value={content} onChange={e=>setContent(e.target.value)} />
      <button onClick={()=>onSave({...note, title, content})}>Guardar</button>
      <button onClick={onCancel}>Cancelar</button>
    </div>
  );
}
