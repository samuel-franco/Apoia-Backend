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
  if (response.status === 204) return null;
  if (response.status === 401 || response.status === 403) {
    throw new Error("Acesso negado (403). Faça login ou verifique sua permissão.");
  }
  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();
  if (!response.ok) {
    throw new Error(
      (typeof data === "string" && data.trim()) ||
        data?.message ||
        `Erro HTTP ${response.status}`
    );
  }
  return data;
}

export async function listarBeneficiarios() {
  const response = await fetch(`${BASE_URL}/api/beneficiarios`, {
    headers: getAuthHeaders(),
  });
  return parseResponse(response);
}

export async function cadastrarBeneficiario(beneficiario) {
  const response = await fetch(`${BASE_URL}/api/beneficiarios`, {
    method: "POST",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(beneficiario),
  });
  return parseResponse(response);
}

export async function atualizarBeneficiario(id, beneficiario) {
  const response = await fetch(`${BASE_URL}/api/beneficiarios/${id}`, {
    method: "PUT",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(beneficiario),
  });
  return parseResponse(response);
}

export async function excluirBeneficiario(id) {
  const response = await fetch(`${BASE_URL}/api/beneficiarios/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return parseResponse(response);
}