import { getAuthData } from "./api";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function getAuthHeaders(extraHeaders = {}) {
  const auth = getAuthData();
  const headers = { ...extraHeaders };

  if (auth?.token) {
    headers["Authorization"] = `Bearer ${auth.token}`;
  }

  return headers;
}

async function parseResponse(response) {
  if (response.status === 204) {
    return null;
  }

  if (response.status === 401 || response.status === 403) {
    throw new Error(
      "Acesso negado (403). Faça login ou verifique se seu perfil tem permissão para esta ação."
    );
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof data === "string" && data.trim()
        ? data
        : data?.message || `Erro HTTP ${response.status}`;
    throw new Error(message);
  }

  return data;
}

export async function verificarStatusApi() {
  const response = await fetch(`${BASE_URL}/api/status`);
  return parseResponse(response);
}

export async function listarDoacoes() {
  const response = await fetch(`${BASE_URL}/api/doacoes`);
  return parseResponse(response);
}

export async function buscarDoacaoPorId(id) {
  const response = await fetch(`${BASE_URL}/api/doacoes/${id}`);
  return parseResponse(response);
}

export async function cadastrarDoacao(doacao) {
  const response = await fetch(`${BASE_URL}/api/doacoes`, {
    method: "POST",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(doacao),
  });
  return parseResponse(response);
}

export async function atualizarDoacao(id, doacao) {
  const response = await fetch(`${BASE_URL}/api/doacoes/${id}`, {
    method: "PUT",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(doacao),
  });
  return parseResponse(response);
}

export async function excluirDoacao(id) {
  const response = await fetch(`${BASE_URL}/api/doacoes/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return parseResponse(response);
}