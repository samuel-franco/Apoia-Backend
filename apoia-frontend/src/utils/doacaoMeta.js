const STORAGE_KEY = "apoia_plus_doacoes_meta_v1";

export const CATEGORIAS_DOACAO = [
  "Alimentos",
  "Roupas",
  "Higiene",
  "Móveis",
  "Outros",
];

function lerMapaLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function salvarMetaDoacao(id, meta) {
  if (!id) return;
  const mapa = lerMapaLocal();
  mapa[String(id)] = {
    ...(mapa[String(id)] || {}),
    ...meta,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mapa));
}

export function removerMetaDoacao(id) {
  if (!id) return;
  const mapa = lerMapaLocal();
  delete mapa[String(id)];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mapa));
}

export function inferirCategoria(item = "", descricao = "") {
  const texto = `${item} ${descricao}`.toLowerCase();
  if (/cesta|arroz|feij[aã]o|leite|alimento|comida|fruta|p[aã]o|agua|água/.test(texto)) {
    return "Alimentos";
  }
  if (/agasalho|roupa|casaco|camisa|cal[cç]a|sapato|t[eê]nis|cobertor|len[cç]ol/.test(texto)) {
    return "Roupas";
  }
  if (/higiene|sabonete|fralda|pasta|escova|shampoo|detergente|limpeza|álcool|alcool/.test(texto)) {
    return "Higiene";
  }
  if (/sof[aá]|cama|mesa|cadeira|arm[aá]rio|geladeira|fog[aã]o|colch[aã]o|m[oó]vel|m[oó]veis/.test(texto)) {
    return "Móveis";
  }
  return "Outros";
}

export function enriquecerDoacao(doacao) {
  const mapa = lerMapaLocal();
  const salvo = mapa[String(doacao.id)] || {};
  const categoria =
    doacao.categoria ||
    salvo.categoria ||
    inferirCategoria(doacao.item, doacao.descricao);
  const status =
    doacao.status ||
    salvo.status ||
    (Number(doacao.quantidade) > 0 ? "DISPONIVEL" : "ENTREGUE");

  return {
    ...doacao,
    categoria,
    status,
  };
}