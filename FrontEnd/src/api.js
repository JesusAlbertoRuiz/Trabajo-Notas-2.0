const API_URL = "http://127.0.0.1:8000";

export async function register(username, email, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    console.error("Error en backend (register):", errorData);
    throw new Error(errorData.detail || "Error al registrar usuario");
  }
  return await response.json();
}

export async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    console.error("Error en backend (login):", errorData);
    throw new Error(errorData.detail || "Error al iniciar sesión");
  }
  return await response.json();
}

export async function getNotes() {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/notes/`, {
    headers: {"Authorization": `Bearer ${token}`}
  });
  if (!response.ok) {
    throw new Error("Error al obtener notas");
  }
  return await response.json();
}

export async function createNote(text) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/notes/`, {
    method: "POST",
    headers: {"Content-Type": "application/json", "Authorization": `Bearer ${token}`},
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error("Error al crear nota");
  }
  return await response.json();
}


export async function updateNote(note_id, text) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/notes/${note_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) throw new Error("Error al actualizar nota");
  return await response.json();
}

export async function deleteNote(note_id) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/notes/${note_id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Error al eliminar nota");
  return await response.json();
}
