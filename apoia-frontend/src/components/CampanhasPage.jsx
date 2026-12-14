import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";
import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

const EMPTY_FORM = {
  titulo: "",
  categoria: CATEGORIAS_DOACAO?.[0] || "Alimentos",
  meta: 50,
  descricao: "",
};

export function CampanhasPage({
  doacoes = [],
  onIrParaDoacoes,
  campanhas,
  campanhasFiltradas,
  formData,
  setFormData,
  editingId,
  handleSubmit,
  handleCancelEdit,
  handleEdit,
  handleDelete,
  busca,
  setBusca,
  loading = false,
  submitting = false,
  deletingId = null,
}) {
  const [localForm, setLocalForm] = useState(EMPTY_FORM);
  const [localCampanhas, setLocalCampanhas] = useState([]);
  const [localBusca, setLocalBusca] = useState("");
  const [localEditingId, setLocalEditingId] = useState(null);

  const currentForm = formData ?? localForm;
  const updateForm = setFormData ?? setLocalForm;
  const currentBusca = busca ?? localBusca;
  const updateBusca = setBusca ?? setLocalBusca;
  const activeEditingId = editingId ?? localEditingId;

  const tituloAtual = currentForm.titulo ?? currentForm.nome ?? "";

  const listaBase = Array.isArray(campanhas) ? campanhas : localCampanhas;
  const listaExibida = Array.isArray(campanhasFiltradas)
    ? campanhasFiltradas
    : listaBase.filter((item) => {
        const termo = currentBusca.trim().toLowerCase();
        if (!termo) return true;
        return [item.titulo, item.nome, item.categoria, item.descricao]
          .filter(Boolean)
          .some((campo) => String(campo).toLowerCase().includes(termo));
      });

  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];

  function calcularArrecadado(categoria) {
    return listaDoacoes
      .filter((d) => !categoria || d.categoria === categoria)
      .reduce((acc, d) => acc + (Number(d.quantidade) || 0), 0);
  }

  function onFormSubmit(e) {
    if (typeof handleSubmit === "function") {
      handleSubmit(e);
      return;
    }

    e.preventDefault();
    const metaNum = Math.max(1, Number(currentForm.meta) || 1);
    const tituloLimpo = tituloAtual.trim();

    if (activeEditingId) {
      setLocalCampanhas((prev) =>
        prev.map((c) =>
          c.id === activeEditingId
            ? {
                ...c,
                titulo: tituloLimpo,
                nome: tituloLimpo,
                categoria: currentForm.categoria,
                meta: metaNum,
                descricao: (currentForm.descricao || "").trim(),
              }
            : c
        )
      );
      setLocalEditingId(null);
    } else {
      const nova = {
        id: Date.now(),
        titulo: tituloLimpo,
        nome: tituloLimpo,
        categoria: currentForm.categoria,
        meta: metaNum,
        descricao: (currentForm.descricao || "").trim(),
      };
      setLocalCampanhas((prev) => [nova, ...prev]);
    }

    setLocalForm(EMPTY_FORM);
  }

  function iniciarEdicao(item) {
    if (typeof handleEdit === "function") {
      handleEdit(item);
      return;
    }
    setLocalEditingId(item.id);
    setLocalForm({
      titulo: item.titulo || item.nome || "",
      categoria: item.categoria || CATEGORIAS_DOACAO?.[0] || "Alimentos",
      meta: item.meta || 50,
      descricao: item.descricao || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelarEdicao() {
    if (typeof handleCancelEdit === "function") {
      handleCancelEdit();
      return;
    }
    setLocalEditingId(null);
    setLocalForm(EMPTY_FORM);
  }

  function removerCampanha(id) {
    if (typeof handleDelete === "function") {
      handleDelete(id);
      return;
    }
    setLocalCampanhas((prev) => prev.filter((c) => c.id !== id));
    if (localEditingId === id) {
      cancelarEdicao();
    }
  }

  return (
    <>
      <PageHeader
        breadcrumbLabel="Campanhas"
        badge="Mobilização"
        title="Campanhas Solidárias"
        subtitle="Organize campanhas temáticas de arrecadação e acompanhe o engajamento da comunidade."
        actions={<ServiceArtwork type="campanhas" size={76} />}
      />

      <section>
        <h2>{activeEditingId ? "Editar Campanha" : "Nova Campanha Solidária"}</h2>
        <p>
          Crie campanhas temáticas ou emergenciais com meta de unidades e
          acompanhe o progresso em relação às doações registradas.
        </p>

        <form onSubmit={onFormSubmit}>
          <label>
            Nome da Campanha *
            <input
              type="text"
              required
              placeholder="Ex.: Volta às Aulas Solidário"
              value={tituloAtual}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  titulo: e.target.value,
                }))
              }
            />
          </label>

          <label>
            Categoria Prioritária *
            <select
              value={currentForm.categoria || "Alimentos"}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  categoria: e.target.value,
                }))
              }
            >
              {(CATEGORIAS_DOACAO || [
                "Alimentos",
                "Roupas",
                "Higiene",
                "Móveis",
                "Outros",
              ]).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label>
            Meta de Unidades *
            <input
              type="number"
              min="1"
              required
              value={currentForm.meta ?? 50}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  meta: e.target.value,
                }))
              }
            />
          </label>

          <label>
            Descrição da Campanha
            <input
              type="text"
              placeholder="Objetivo, público-alvo ou prazo"
              value={currentForm.descricao || ""}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  descricao: e.target.value,
                }))
              }
            />
          </label>

          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting
                ? "Salvando..."
                : activeEditingId
                  ? "Atualizar campanha"
                  : "Criar campanha"}
            </button>

            {activeEditingId && (
              <button type="button" onClick={cancelarEdicao}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <div className="list-toolbar">
          <h2>
            Campanhas ativas ({listaExibida.length}
            {listaExibida.length !== listaBase.length
              ? ` de ${listaBase.length}`
              : ""}
            )
          </h2>

          <input
            type="search"
            placeholder="Buscar por nome, categoria ou objetivo..."
            value={currentBusca}
            onChange={(e) => updateBusca(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Carregando campanhas...</p>
        ) : listaExibida.length === 0 ? (
          <p>Nenhuma campanha cadastrada.</p>
        ) : (
          <div className="cards-grid">
            {listaExibida.map((item, idx) => {
              const meta = Math.max(1, Number(item.meta) || 1);
              const arrecadado = calcularArrecadado(item.categoria);
              const percentual = Math.min(
                100,
                Math.round((arrecadado / meta) * 100)
              );

              return (
                <article key={item.id ?? idx} className="entity-card">
                  <div className="entity-card-top">
                    <ServiceArtwork type="campanhas" size={54} />
                    <span className="badge-categoria">{item.categoria}</span>
                  </div>

                  <div className="entity-card-body">
                    <h4>{item.titulo || item.nome}</h4>
                    {item.descricao && <p>{item.descricao}</p>}

                    <div className="campaign-progress-box">
                      <div className="campaign-progress-meta">
                        <span>
                          <strong>{arrecadado}</strong> de {meta} unidades
                        </span>
                        <span className="campaign-percent">{percentual}%</span>
                      </div>
                      <div className="campaign-progress-track">
                        <div
                          className="campaign-progress-fill"
                          style={{ width: `${percentual}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="card-actions">
                    {typeof onIrParaDoacoes === "function" && (
                      <button type="button" onClick={onIrParaDoacoes}>
                        Contribuir
                      </button>
                    )}
                    <button type="button" onClick={() => iniciarEdicao(item)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => removerCampanha(item.id)}
                      disabled={deletingId === item.id}
                    >
                      {deletingId === item.id ? "Excluindo..." : "Excluir"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}