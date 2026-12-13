const API_URL = "http://localhost:8080";

export function getAuthData() {
  const raw = localStorage.getItem("apoiaplus_auth");
  return raw ? JSON.parse(raw) : null;
}

export function logout() {
  localStorage.removeItem("apoiaplus_auth");
}

export async function login(email, senha) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });

  if (!response.ok) {
    throw new Error("E-mail ou senha inválidos.");
  }

  const data = await response.json();
  localStorage.setItem("apoiaplus_auth", JSON.stringify(data));
  return data;
}

export async function register(nome, email, senha) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha }),
  });

  if (!response.ok) {
    throw new Error("Não foi possível cadastrar o usuário.");
  }

  return response.json();
}

export async function fetchComAuth(endpoint, options = {}) {
  const auth = getAuthData();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (auth?.token) {
    headers["Authorization"] = `Bearer ${auth.token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error("Acesso negado ou sessão expirada. Verifique seu login e permissão.");
  }

  return response;
}