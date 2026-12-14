import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";

const EMPTY_FORM = {
  doacaoId: "",
  solicitante: "",
  tipoSolicitante: "Beneficiário",
  quantidadeSolicitada: 1,
  observacao: "",
};

export function SolicitacoesPage({
  doacoes = [],
  solicitacoes,
  solicitacoesFiltradas,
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
  const [localSolicitacoes, setLocalSolicitacoes] = useState([]);
  const [localBusca, setLocalBusca] = useState("");

  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];
  const currentForm = formData ?? localForm;
  const updateForm = setFormData ?? setLocalForm;
  const currentBusca = busca ?? localBusca;
  const updateBusca = setBusca ?? setLocalBusca;

  const listaBase = Array.isArray(solicitacoes)
    ? solicitacoes
    : localSolicitacoes;

  const listaExibida = Array.isArray(solicitacoesFiltradas)
    ? solicitacoesFiltradas
    : listaBase.filter((item) => {
        const termo = currentBusca.trim().toLowerCase();
        if (!termo) return true;
        return [
          item.itemNome,
          item.solicitante,
          item.tipoSolicitante,
          item.observacao,
          item.status,
        ]
          .filter(Boolean)
          .some((campo) => String(campo).toLowerCase().includes(termo));
      });

  const doacaoSelecionada = listaDoacoes.find(
    (d) => String(d.id) === String(currentForm.doacaoId)
  );
  const maxDisponivel = Math.max(1, Number(doacaoSelecionada?.quantidade) || 1);

  function onFormSubmit(e) {
    if (typeof handleSubmit === "function") {
      handleSubmit(e);
      return;
    }

    e.preventDefault();
    if (!currentForm.solicitante?.trim()) return;

    const doacaoAlvo =
      doacaoSelecionada || (listaDoacoes.length > 0 ? listaDoacoes[0] : null);
    const qtd = Math.min(
      Math.max(1, Number(currentForm.quantidadeSolicitada) || 1),
      doacaoAlvo ? Math.max(1, Number(doacaoAlvo.quantidade) || 1) : 999
    );

    const novaSolicitacao = {
      id: Date.now(),
      doacaoId: doacaoAlvo?.id ?? "",
      itemNome: doacaoAlvo?.item || "Item solidário",
      categoria: doacaoAlvo?.categoria || "Geral",
      solicitante: currentForm.solicitante.trim(),
      tipoSolicitante: currentForm.tipoSolicitante || "Beneficiário",
      quantidadeSolicitada: qtd,
      observacao: (currentForm.observacao || "").trim(),
      status: "Pendente",
    };

    setLocalSolicitacoes((prev) => [novaSolicitacao, ...prev]);
    setLocalForm((prev) => ({
      ...EMPTY_FORM,
      doacaoId: prev.doacaoId,
      tipoSolicitante: prev.tipoSolicitante,
    }));
  }

  function atualizarStatus(id, novoStatus) {
    if (typeof handleStatusChange === "function") {
      handleStatusChange(id, novoStatus);
      return;
    }
    setLocalSolicitacoes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: novoStatus } : item
      )
    );
  }

  function removerSolicitacao(id) {
    if (typeof handleDelete === "function") {
      handleDelete(id);
      return;
    }
    setLocalSolicitacoes((prev) => prev.filter((item) => item.id !== id));
  }

  function statusBadgeClass(status) {
    const normalizado = String(status || "Pendente").toLowerCase();
    if (normalizado.includes("aprov")) return "badge-status is-approved";
    if (normalizado.includes("recus") || normalizado.includes("rejeit"))
      return "badge-status is-rejected";
    return "badge-status is-pending";
  }

  return (
    <>
      <PageHeader
        breadcrumbLabel="Solicitações"
        badge="Atendimento"
        title="Solicitações de Apoio"
        subtitle="Registre e acompanhe pedidos de doação enviados por beneficiários e instituições."
        actions={<ServiceArtwork type="solicitacoes" size={76} />}
      />

      <section>
        <h2>Solicitações de Ajuda</h2>
        <p>
          Beneficiários ou instituições podem solicitar itens disponíveis no
          catálogo de doações para análise e entrega.
        </p>

        {listaDoacoes.length === 0 ? (
          <p>
            Não há doações disponíveis no momento para solicitar. Cadastre uma
            doação na aba <strong>Doações</strong> primeiro.
          </p>
        ) : (
          <form onSubmit={onFormSubmit}>
            <label>
              Doação Disponível *
              <select
                required
                value={currentForm.doacaoId || listaDoacoes[0]?.id || ""}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    doacaoId: e.target.value,
                  }))
                }
              >
                {listaDoacoes.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.item} ({d.categoria} • {d.quantidade ?? 1} disp.)
                  </option>
                ))}
              </select>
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
              Nome do Solicitante *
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
              Quantidade Solicitada *
              <input
                type="number"
                min="1"
                max={maxDisponivel}
                required
                value={currentForm.quantidadeSolicitada ?? 1}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    quantidadeSolicitada: e.target.value,
                  }))
                }
              />
            </label>

            <label className="full-width">
              Observação / Justificativa
              <textarea
                placeholder="Informe urgência, entrega ou detalhes adicionais..."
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
            Pedidos registrados ({listaExibida.length}
            {listaExibida.length !== listaBase.length
              ? ` de ${listaBase.length}`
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
        ) : listaExibida.length === 0 ? (
          <p>Nenhuma solicitação de ajuda registrada até o momento.</p>
        ) : (
          <div className="cards-grid">
            {listaExibida.map((item, idx) => (
              <article key={item.id ?? idx} className="entity-card">
                <div className="entity-card-top">
                  <ServiceArtwork type="solicitacoes" size={54} />
                  <span className={statusBadgeClass(item.status)}>
                    {item.status || "Pendente"}
                  </span>
                </div>

                <div className="entity-card-body">
                  <h4>{item.itemNome || "Item solicitado"}</h4>
                  <p>
                    <strong>Solicitante:</strong> {item.solicitante} (
                    {item.tipoSolicitante || "Beneficiário"})
                  </p>
                  <p>
                    <strong>Quantidade:</strong> {item.quantidadeSolicitada ?? 1}
                  </p>
                  {item.observacao && (
                    <p className="doacao-desc">{item.observacao}</p>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    onClick={() => atualizarStatus(item.id, "Aprovada")}
                  >
                    Aprovar
                  </button>
                  <button
                    type="button"
                    onClick={() => atualizarStatus(item.id, "Recusada")}
                  >
                    Recusar
                  </button>
                  <button
                    type="button"
                    onClick={() => removerSolicitacao(item.id)}
                    disabled={deletingId === item.id}
                  >
                    {deletingId === item.id ? "Excluindo..." : "Excluir"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}