import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";

const EMPTY_FORM = {
  nome: "",
  endereco: "",
  atuacao: "",
  itensPrioritarios: "",
};

export function InstituicoesPage({
  instituicoes,
  instituicoesFiltradas,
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

  const atuacaoAtual =
    currentForm.atuacao ?? currentForm.areaAtuacao ?? currentForm.area_atuacao ?? "";

  const listaBase = Array.isArray(instituicoes) ? instituicoes : [];
  const listaExibida = Array.isArray(instituicoesFiltradas)
    ? instituicoesFiltradas
    : listaBase.filter((item) => {
        const termo = currentBusca.trim().toLowerCase();
        if (!termo) return true;
        return [
          item.nome,
          item.endereco,
          item.atuacao,
          item.areaAtuacao,
          item.area_atuacao,
          item.itensPrioritarios,
          item.itens_prioritarios,
        ]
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

  return (
    <>
      <PageHeader
        breadcrumbLabel="Instituições"
        badge="Rede Parceira"
        title="Instituições"
        subtitle="Cadastre ONGs, abrigos e centros parceiros com endereço, área de atuação e itens prioritários."
        actions={<ServiceArtwork type="instituicoes" size={76} />}
      />

      <section>
        <h2>
          {editingId ? "Editar Instituição" : "Cadastro de Instituições"}
        </h2>
        <p>
          Cadastre ONGs, abrigos e centros parceiros com endereço, área de
          atuação e itens prioritários.
        </p>

        <form onSubmit={onFormSubmit}>
          <label>
            Nome da Instituição *
            <input
              type="text"
              required
              placeholder="Ex.: Abrigo Luz do Amanhã"
              value={currentForm.nome || ""}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  nome: e.target.value,
                }))
              }
            />
          </label>

          <label>
            Endereço / Ponto de Coleta *
            <input
              type="text"
              required
              placeholder="Ex.: Rua 10, nº 55 - Bairro Centro"
              value={currentForm.endereco || ""}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  endereco: e.target.value,
                }))
              }
            />
          </label>

          <label>
            Área de Atuação *
            <input
              type="text"
              required
              placeholder="Ex.: Assistência alimentar, apoio infantil, idosos"
              value={atuacaoAtual}
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  atuacao: e.target.value,
                }))
              }
            />
          </label>

          <label>
            Itens Prioritários *
            <input
              type="text"
              required
              placeholder="Ex.: Cestas básicas, fraldas, cobertores"
              value={
                currentForm.itensPrioritarios ??
                currentForm.itens_prioritarios ??
                ""
              }
              onChange={(e) =>
                updateForm((prev) => ({
                  ...(prev ?? EMPTY_FORM),
                  itensPrioritarios: e.target.value,
                }))
              }
            />
          </label>

          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting
                ? "Salvando..."
                : editingId
                  ? "Atualizar instituição"
                  : "Cadastrar instituição"}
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
            Instituições parceiras ({listaExibida.length}
            {listaExibida.length !== listaBase.length
              ? ` de ${listaBase.length}`
              : ""}
            )
          </h2>

          <input
            type="search"
            placeholder="Buscar por nome, endereço ou área..."
            value={currentBusca}
            onChange={(e) => updateBusca(e.target.value)}
          />
        </div>

        {loading ? (
          <p>Carregando instituições...</p>
        ) : listaExibida.length === 0 ? (
          <p>Nenhuma instituição encontrada.</p>
        ) : (
          <div className="cards-grid">
            {listaExibida.map((item, idx) => {
              const area =
                item.atuacao || item.areaAtuacao || item.area_atuacao || "";
              const itens =
                item.itensPrioritarios || item.itens_prioritarios || "";

              return (
                <article key={item.id ?? idx} className="entity-card">
                  <div className="entity-card-top">
                    <ServiceArtwork type="instituicoes" size={54} />
                    {area && <span className="badge-area">{area}</span>}
                  </div>

                  <div className="entity-card-body">
                    <h4>{item.nome}</h4>
                    {item.endereco && (
                      <p>
                        <strong>Endereço:</strong> {item.endereco}
                      </p>
                    )}
                    {itens && (
                      <p>
                        <strong>Itens prioritários:</strong> {itens}
                      </p>
                    )}
                  </div>

                  <div className="card-actions">
                    {typeof handleEdit === "function" && (
                      <button type="button" onClick={() => handleEdit(item)}>
                        Editar
                      </button>
                    )}
                    {typeof handleDelete === "function" && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                      >
                        {deletingId === item.id ? "Excluindo..." : "Excluir"}
                      </button>
                    )}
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