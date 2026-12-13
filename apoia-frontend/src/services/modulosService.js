import { fetchComAuth } from "./api";

async function requestJson(endpoint, options = {}) {
  const response = await fetchComAuth(endpoint, options);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const msg =
      data?.message ||
      data?.error ||
      `Erro na requisição (${response.status}).`;
    throw new Error(msg);
  }

  return data;
}

// Beneficiários
export function listarBeneficiarios() {
  return requestJson("/api/beneficiarios");
}

export function cadastrarBeneficiario(payload) {
  return requestJson("/api/beneficiarios", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function excluirBeneficiario(id) {
  return requestJson(`/api/beneficiarios/${id}`, {
    method: "DELETE",
  });
}

// Instituições
export function listarInstituicoes() {
  return requestJson("/api/instituicoes");
}

export function cadastrarInstituicao(payload) {
  return requestJson("/api/instituicoes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function excluirInstituicao(id) {
  return requestJson(`/api/instituicoes/${id}`, {
    method: "DELETE",
  });
}

// Campanhas
export function listarCampanhas() {
  return requestJson("/api/campanhas");
}

export function cadastrarCampanha(payload) {
  return requestJson("/api/campanhas", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function excluirCampanha(id) {
  return requestJson(`/api/campanhas/${id}`, {
    method: "DELETE",
  });
}

// Solicitações
export function listarSolicitacoes() {
  return requestJson("/api/solicitacoes");
}

export function cadastrarSolicitacao(payload) {
  return requestJson("/api/solicitacoes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function atualizarSolicitacao(id, payload) {
  return requestJson(`/api/solicitacoes/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function excluirSolicitacao(id) {
  return requestJson(`/api/solicitacoes/${id}`, {
    method: "DELETE",
  });
}