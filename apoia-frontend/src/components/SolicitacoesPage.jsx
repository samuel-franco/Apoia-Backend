import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";

const EMPTY_FORM = {
  doacaoId: "",
  solicitante: "",
  tipoSolicitante: "Beneficiário",
  quantidade: 1,
  observacao: "",
};

export function SolicitacoesPage({
  solicitacoes,
  doacoes,
  formData,
  setFormData,
  handleSubmit,
  handleStatusChange,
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

  const listaSolicitacoes = Array.isArray(solicitacoes) ? solicitacoes : [];
  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];

  const doacoesDisponiveis = listaDoacoes.filter(
    (d) => Number(d.quantidade ?? 0) > 0
  );

  const solicitacoesFiltradas = listaSolicitacoes.filter((pedido) => {
    const termo = currentBusca.trim().toLowerCase();
    if (!termo) return true;
    const itemNome =
      pedido.doacaoItem || pedido.item || pedido.doacao?.item || "";
    const solicitanteNome =
      pedido.solicitante || pedido.nomeSolicitante || "";
    const statusNome = pedido.status || "";
    return [itemNome, solicitanteNome, statusNome, pedido.observacao]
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

  const getStatusClass = (status) => {
    const s = (status || "Pendente").toLowerCase();
    if (s.includes("aprov") || s.includes("entreg") || s.includes("conclu")) {
      return "badge-status is-approved";
    }
    if (s.includes("recus") || s.includes("cancel") || s.includes("negad")) {
      return "badge-status is-rejected";
    }
    return "badge-status is-pending";
  };

  return (
    <div className="full-page">
      <PageHeader
        breadcrumbLabel="Solicitações"
        badge="Atendimento"
        title="Solicitações de Apoio"
        subtitle="Registre e acompanhe pedidos de doação enviados por beneficiários e instituições."
        actions={<ServiceArtwork type="solicitacoes" size={76} />}
      />

      <div className="page-container">
        <section>
          <h2>Solicitações de Ajuda</h2>
          <p>
            Beneficiários ou instituições podem solicitar itens disponíveis no
            catálogo de doações para análise e entrega.
          </p>

          {doacoesDisponiveis.length === 0 ? (
            <p className="empty-hint">
              Não há doações disponíveis no momento para solicitar. Cadastre uma
              doação na aba <strong>Doações</strong> primeiro.
            </p>
          ) : (
            <form onSubmit={onFormSubmit}>
              <label>
                Item Disponível *
                <select
                  required
                  value={currentForm.doacaoId ?? ""}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...(prev ?? EMPTY_FORM),
                      doacaoId: e.target.value,
                    }))
                  }
                >
                  <option value="">Selecione uma doação...</option>
                  {doacoesDisponiveis.map((doacao) => (
                    <option key={doacao.id} value={doacao.id}>
                      {doacao.item} ({doacao.categoria}) — {doacao.quantidade}{" "}
                      un. disponíveis
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Solicitante (Família ou Instituição) *
                <input
                  type="text"
                  required
                  placeholder="Ex.: Família Silva ou Abrigo Esperança"
                  value={currentForm.solicitante || ""}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...(prev ?? EMPTY_FORM),
                      solicitante: e.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Tipo de Solicitante *
                <select
                  value={currentForm.tipoSolicitante || "Beneficiário"}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...(prev ?? EMPTY_FORM),
                      tipoSolicitante: e.target.value,
                    }))
                  }
                >
                  <option value="Beneficiário">Beneficiário</option>
                  <option value="Instituição">Instituição</option>
                </select>
              </label>

              <label>
                Quantidade Solicitada *
                <input
                  type="number"
                  min="1"
                  required
                  value={currentForm.quantidade ?? 1}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...(prev ?? EMPTY_FORM),
                      quantidade: Number(e.target.value),
                    }))
                  }
                />
              </label>

              <label>
                Observação
                <textarea
                  placeholder="Detalhes de entrega, urgência ou observações"
                  value={currentForm.observacao || ""}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...(prev ?? EMPTY_FORM),
                      observacao: e.target.value,
                    }))
                  }
                />
              </label>

              <div className="form-actions">
                <button type="submit" disabled={submitting}>
                  {submitting ? "Enviando..." : "Registrar solicitação"}
                </button>
              </div>
            </form>
          )}
        </section>

        <section>
          <div className="list-toolbar">
            <h2>
              Pedidos registrados ({solicitacoesFiltradas.length}
              {solicitacoesFiltradas.length !== listaSolicitacoes.length
                ? ` de ${listaSolicitacoes.length}`
                : ""}
              )
            </h2>

            <input
              type="search"
              placeholder="Buscar por item, solicitante ou status..."
              value={currentBusca}
              onChange={(e) => updateBusca(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Carregando solicitações...</p>
          ) : solicitacoesFiltradas.length === 0 ? (
            <p>Nenhuma solicitação de ajuda registrada até o momento.</p>
          ) : (
            <div className="cards-grid">
              {solicitacoesFiltradas.map((pedido, idx) => {
                const statusAtual = pedido.status || "Pendente";
                const itemTitulo =
                  pedido.doacaoItem ||
                  pedido.item ||
                  pedido.doacao?.item ||
                  `Doação #${pedido.doacaoId ?? ""}`;
                const nomeSolicitante =
                  pedido.solicitante || pedido.nomeSolicitante || "Solicitante";

                return (
                  <article key={pedido.id ?? idx} className="entity-card">
                    <div className="entity-card-top">
                      <ServiceArtwork type="solicitacoes" size={54} />
                      <span className={getStatusClass(statusAtual)}>
                        {statusAtual}
                      </span>
                    </div>

                    <div className="entity-card-body">
                      <h4>{itemTitulo}</h4>
                      <p>
                        <strong>Solicitante:</strong> {nomeSolicitante}
                        {pedido.tipoSolicitante
                          ? ` (${pedido.tipoSolicitante})`
                          : ""}
                      </p>
                      {pedido.quantidade !== undefined && (
                        <p>
                          <strong>Quantidade:</strong> {pedido.quantidade} un.
                        </p>
                      )}
                      {pedido.observacao && (
                        <p className="doacao-desc">{pedido.observacao}</p>
                      )}
                    </div>

                    <div className="card-actions">
                      {typeof handleStatusChange === "function" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(pedido.id, "APROVADA")
                            }
                          >
                            Aprovar
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(pedido.id, "RECUSADA")
                            }
                          >
                            Recusar
                          </button>
                        </>
                      )}

                      {typeof handleDelete === "function" && (
                        <button
                          type="button"
                          onClick={() => handleDelete(pedido.id)}
                          disabled={deletingId === pedido.id}
                        >
                          {deletingId === pedido.id ? "Excluindo..." : "Excluir"}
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