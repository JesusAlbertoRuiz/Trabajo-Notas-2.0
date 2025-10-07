import "../estilo/estiloNotas.css";

export default function Navbar({ onCreate, onSave, onDelete, onUpload, onToggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">TrabajoNotas</div>
      <div className="navbar-actions">
        <button onClick={onCreate}>Crear Nota</button>
        <button onClick={onSave}>Guardar Nota</button>
        <button onClick={onDelete}>Eliminar</button>
        <label className="btn-upload">
          Agregar Archivo
          <input type="file" hidden onChange={(e) => onUpload(e.target.files[0])} />
        </label>
      </div>
      <div className="hamburger" onClick={onToggleSidebar}>☰</div>
    </nav>
  );
}
