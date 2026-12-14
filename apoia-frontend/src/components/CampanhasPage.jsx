import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";
import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

const EMPTY_FORM = {
  titulo: "",
  nome: "",
  categoria: "Alimentos",
  metaUnidades: 50,
  descricao: "",
};

export function CampanhasPage({
  campanhas,
  doacoes,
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
  const [localBusca, setLocalBusca] = useState("");

  const currentForm = formData ?? localForm;
  const updateForm = setFormData ?? setLocalForm;
  const currentBusca = busca ?? localBusca;
  const updateBusca = setBusca ?? setLocalBusca;

  const listaCampanhas = Array.isArray(campanhas) ? campanhas : [];
  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];

  const campanhasFiltradas = listaCampanhas.filter((campanha) => {
    const termo = currentBusca.trim().toLowerCase();
    if (!termo) return true;
    const titulo = campanha.titulo || campanha.nome || "";
    return [titulo, campanha.categoria, campanha.descricao]
      .filter(Boolean)
      .some((campo) => String(campo).toLowerCase().includes(termo));
  });

  const onFormSubmit = (e) => {
    if (typeof handleSubmit === "function") {
      handleSubmit(e);
    } else {
      e.preventDefault();
    }
  };

  const calcularProgresso = (campanha) => {
    const meta = Number(campanha.metaUnidades || campanha.meta || 0);
    if (meta <= 0) return { arrecadado: 0, meta: 0, percentual: 0 };

    const arrecadado =
      campanha.unidadesArrecadadas !== undefined
        ? Number(campanha.unidadesArrecadadas)
        : listaDoacoes
            .filter(
              (d) =>
                (d.categoria || "").toLowerCase() ===
                (campanha.categoria || "").toLowerCase()
            )
            .reduce((acc, d) => acc + Number(d.quantidade || 0), 0);

    const percentual = Math.min(100, Math.round((arrecadado / meta) * 100));
    return { arrecadado, meta, percentual };
  };

  const tituloAtual = currentForm.titulo ?? currentForm.nome ?? "";

  return (
    <div className="full-page">
      <PageHeader
        breadcrumbLabel="Campanhas"
        badge="Mobilização"
        title="Campanhas Solidárias"
        subtitle="Organize campanhas temáticas de arrecadação e acompanhe o engajamento da comunidade."
        actions={<ServiceArtwork type="campanhas" size={76} />}
      />

      <div className="page-container">
        <section>
          <h2>
            {editingId ? "Editar Campanha" : "Campanhas de Arrecadação"}
          </h2>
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
                    nome: e.target.value,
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
                {(Array.isArray(CATEGORIAS_DOACAO) &&
                CATEGORIAS_DOACAO.length > 0
                  ? CATEGORIAS_DOACAO
                  : ["Alimentos", "Roupas", "Higiene", "Móveis", "Outros"]
                ).map((cat) => (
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
                value={currentForm.metaUnidades ?? currentForm.meta ?? 50}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    metaUnidades: Number(e.target.value),
                    meta: Number(e.target.value),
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
                  : editingId
                    ? "Atualizar campanha"
                    : "Criar campanha"}
              </button>

              {editingId && typeof handleCancelEdit === "function" && (
                <button type="button" onClick={handleCancelEdit}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="list-toolbar">
            <h2>
              Campanhas ativas ({campanhasFiltradas.length}
              {campanhasFiltradas.length !== listaCampanhas.length
                ? ` de ${listaCampanhas.length}`
                : ""}
              )
            </h2>

            <input
              type="search"
              placeholder="Buscar por nome, categoria ou descrição..."
              value={currentBusca}
              onChange={(e) => updateBusca(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Carregando campanhas...</p>
          ) : campanhasFiltradas.length === 0 ? (
            <p>Nenhuma campanha cadastrada.</p>
          ) : (
            <div className="cards-grid">
              {campanhasFiltradas.map((campanha, idx) => {
                const { arrecadado, meta, percentual } =
                  calcularProgresso(campanha);
                const nomeCampanha =
                  campanha.titulo || campanha.nome || "Campanha Solidária";

                return (
                  <article key={campanha.id ?? idx} className="entity-card">
                    <div className="entity-card-top">
                      <ServiceArtwork type="campanhas" size={54} />
                      <span className="badge-categoria">
                        {campanha.categoria || "Geral"}
                      </span>
                    </div>

                    <div className="entity-card-body">
                      <h4>{nomeCampanha}</h4>
                      {campanha.descricao && <p>{campanha.descricao}</p>}

                      <div className="campaign-progress-box">
                        <div className="campaign-progress-meta">
                          <span>
                            <strong>{arrecadado}</strong> / {meta} un.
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
                      {typeof handleEdit === "function" && (
                        <button
                          type="button"
                          onClick={() => handleEdit(campanha)}
                        >
                          Editar
                        </button>
                      )}
                      {typeof handleDelete === "function" && (
                        <button
                          type="button"
                          onClick={() => handleDelete(campanha.id)}
                          disabled={deletingId === campanha.id}
                        >
                          {deletingId === campanha.id
                            ? "Excluindo..."
                            : "Excluir"}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}