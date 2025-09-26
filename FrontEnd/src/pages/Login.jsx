import { useState } from "react";
import { login } from "../api.js"; 
import { useNavigate } from "react-router-dom";
import "../estilo/estilo.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await login(username, password);
      const token = res.access_token;
      localStorage.setItem("token", token);
      localStorage.setItem("user_id", res.user_id);
      if (onLogin) onLogin(token);
      navigate("/notes"); 
    } catch (err) {
      console.error(err);
      setError(err.detail || err.message || "Error al iniciar sesión");
    }
  }

  return (
    <div className="form-container d-flex justify-content-center align-items-center vh-100">
      <div className="col-md-6 bg-white p-5 shadow">
        <h2 className="text-center">Inicia Sesión</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Usuario:</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña:</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <p><a href="/register">No tienes cuenta, crea una.</a></p>
          <button type="submit" className="btn btn-primary w-100">Inicia Sesión</button>
        </form>
      </div>
    </div>
  );
}
