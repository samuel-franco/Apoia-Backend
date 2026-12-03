const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

async function parseResponse(response) {
  if (response.status === 204) {
    return null;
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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(doacao),
  });
  return parseResponse(response);
}

export async function atualizarDoacao(id, doacao) {
  const response = await fetch(`${BASE_URL}/api/doacoes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(doacao),
  });
  return parseResponse(response);
}

export async function excluirDoacao(id) {
  const response = await fetch(`${BASE_URL}/api/doacoes/${id}`, {
    method: "DELETE",
  });
  return parseResponse(response);
}