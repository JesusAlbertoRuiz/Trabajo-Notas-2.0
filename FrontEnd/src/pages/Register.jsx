import { useState } from "react";
import { register } from "../api.js";
import { useNavigate } from "react-router-dom";
import "../estilo/estilo.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await register(username, email, password);
      setMessage("Cuenta creada con éxito. Ahora puedes iniciar sesión.");
      setTimeout(() => navigate("/"), 1500); 
    } catch (err) {
      console.error("Error al registrar usuario:", err.message);
      setMessage(err.message || "Error al registrar usuario.");
    }
  }

  return (
    <div className="form-container d-flex justify-content-center align-items-center vh-100">
      <div className="col-md-6 bg-white p-5 shadow">
        <h2 className="text-center">Crear Cuenta</h2>
        {message && <div className="alert alert-info">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Usuario:</label>
            <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required/>
          </div>
          <div className="mb-3">
            <label className="form-label">Correo:</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required/>
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña:</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required/>
          </div>
          <button type="submit" className="btn btn-primary w-100">Registrarse</button>
        </form>
        <p className="mt-3">
          <a href="/">¿Ya tienes cuenta? Inicia sesión</a>
        </p>
      </div>
    </div>
  );
}
