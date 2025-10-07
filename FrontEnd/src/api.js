const API_URL = "http://127.0.0.1:8000";

function getToken() {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No hay token de usuario. Inicia sesión primero.");
  return token;
}

async function handleResponse(response) {
  if (!response.ok) {
    let errorMsg = `Error: ${response.status}`;
    try {
      const data = await response.json();
      if (data.detail) errorMsg = data.detail;
    } catch {}
    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user_id");
      errorMsg = "Sesión expirada. Por favor inicia sesión de nuevo.";
    }
    throw new Error(errorMsg);
  }
  return await response.json();
}

export async function register(username, email, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  return handleResponse(response);
}

export async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await handleResponse(response);
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user_id", data.user_id);
  return data;
}

async function fetchWithToken(url, options = {}) {
  const token = getToken();
  options.headers = {
    ...(options.headers || {}),
    "Authorization": `Bearer ${token}`
  };
  const response = await fetch(url, options);
  return handleResponse(response);
}

export async function getNotes() {
  return fetchWithToken(`${API_URL}/notes/`);
}

export async function createNote(text) {
  return fetchWithToken(`${API_URL}/notes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
}

export async function updateNote(note_id, text) {
  return fetchWithToken(`${API_URL}/notes/${note_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
}

export async function deleteNote(note_id) {
  return fetchWithToken(`${API_URL}/notes/${note_id}`, {
    method: "DELETE"
  });
}

export async function uploadNoteFile(note_id, file) {
  const formData = new FormData();
  formData.append("file", file);

  return fetchWithToken(`${API_URL}/notes/${note_id}/upload`, {
    method: "POST",
    body: formData
  });
}
