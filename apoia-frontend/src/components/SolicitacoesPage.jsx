import { useEffect, useState } from "react";
import {
  atualizarSolicitacao,
  cadastrarSolicitacao,
  excluirSolicitacao,
  listarSolicitacoes,
} from "../services/modulosService";

const FORM_VAZIO = {
  doacaoId: "",
  solicitante: "",
  quantidadeSolicitada: 1,
  observacao: "",
};

export function SolicitacoesPage({ doacoes = [] }) {
  const disponiveis = doacoes.filter((d) => Number(d.quantidade) > 0);
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [aviso, setAviso] = useState("");
  const [erro, setErro] = useState("");

  async function carregarSolicitacoes() {
    setLoading(true);
    setErro("");
    try {
      const lista = await listarSolicitacoes();
      setSolicitacoes(Array.isArray(lista) ? lista : []);
    } catch (error) {
      setErro(`Falha ao carregar solicitações: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarSolicitacoes();
  }, []);

  useEffect(() => {
    if (!form.doacaoId && disponiveis.length > 0) {
      setForm((prev) => ({ ...prev, doacaoId: String(disponiveis[0].id) }));
    }
  }, [disponiveis, form.doacaoId]);

  const doacaoSelecionada = disponiveis.find(
    (d) => String(d.id) === String(form.doacaoId)
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setErro("");
    setForm((prev) => ({
      ...prev,
      [name]: name === "quantidadeSolicitada" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");
    setAviso("");

    if (!doacaoSelecionada) {
      setErro("Selecione um item disponível no catálogo.");
      return;
    }

    const qtd = Number(form.quantidadeSolicitada);
    const maxQtd = Number(doacaoSelecionada.quantidade) || 1;
    if (!qtd || qtd < 1 || qtd > maxQtd) {
      setErro(`Informe uma quantidade entre 1 e ${maxQtd} unidades.`);
      return;
    }

    const payload = {
      doacaoId: Number(doacaoSelecionada.id),
      itemNome: doacaoSelecionada.item,
      categoria: doacaoSelecionada.categoria || "Outros",
      solicitante: form.solicitante.trim(),
      quantidadeSolicitada: qtd,
      observacao: form.observacao.trim(),
      status: "Pendente",
      criadaEm: new Date().toLocaleDateString("pt-BR"),
    };

    setSubmitting(true);
    try {
      const criada = await cadastrarSolicitacao(payload);
      setSolicitacoes((prev) => [criada, ...prev]);
      setForm((prev) => ({
        ...FORM_VAZIO,
        doacaoId: prev.doacaoId,
      }));
      setAviso(
        `Solicitação de ${qtd} un. de "${criada.itemNome}" registrada como Pendente.`
      );
    } catch (error) {
      setErro(`Não foi possível registrar solicitação: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAvancarStatus(solicitacao) {
    const ordem = ["Pendente", "Aprovada", "Entregue"];
    const idx = ordem.indexOf(solicitacao.status);
    const proximo = ordem[(idx + 1) % ordem.length];

    setErro("");
    try {
      const atualizada = await atualizarSolicitacao(solicitacao.id, {
        ...solicitacao,
        status: proximo,
      });
      setSolicitacoes((prev) =>
        prev.map((s) => (s.id === solicitacao.id ? atualizada : s))
      );
    } catch (error) {
      setErro(`Não foi possível atualizar o status: ${error.message}`);
    }
  }

  async function handleRemover(id) {
    setErro("");
    setAviso("");
    try {
      await excluirSolicitacao(id);
      setSolicitacoes((prev) => prev.filter((s) => s.id !== id));
      setAviso("Solicitação removida.");
    } catch (error) {
      setErro(`Não foi possível remover solicitação: ${error.message}`);
    }
  }

  return (
    <div className="home-container">
      <section className="steps-section">
        <h2>Solicitações de Ajuda</h2>
        <p style={{ color: "#475569", marginBottom: "16px" }}>
          Beneficiários ou instituições podem solicitar itens disponíveis no
          catálogo de doações para análise e entrega.
        </p>

        {aviso && (
          <div className="module-alert" role="status">
            <span>{aviso}</span>
            <button type="button" onClick={() => setAviso("")}>
              ×
            </button>
          </div>
        )}

        {erro && (
          <div className="module-alert module-alert-error" role="alert">
            <span>{erro}</span>
            <button type="button" onClick={() => setErro("")}>
              ×
            </button>
          </div>
        )}

        {disponiveis.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            Não há doações disponíveis no momento para solicitar. Cadastre uma
            doação na aba <strong>Doações</strong> primeiro.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="module-form">
            <div className="form-row-2">
              <label>
                Item Disponível *
                <select
                  name="doacaoId"
                  value={form.doacaoId}
                  onChange={handleChange}
                >
                  {disponiveis.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.item} ({d.quantidade} un. disponíveis — {d.categoria})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Beneficiário ou Instituição Solicitante *
                <input
                  type="text"
                  name="solicitante"
                  required
                  placeholder="Ex.: Família Souza ou Casa de Acolhida"
                  value={form.solicitante}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className="form-row-2">
              <label>
                Quantidade Solicitada (máx.:{" "}
                {doacaoSelecionada ? doacaoSelecionada.quantidade : 1}) *
                <input
                  type="number"
                  name="quantidadeSolicitada"
                  min="1"
                  max={doacaoSelecionada ? doacaoSelecionada.quantidade : 1}
                  required
                  value={form.quantidadeSolicitada}
                  onChange={handleChange}
                />
              </label>

              <label>
                Observação / Urgência
                <input
                  type="text"
                  name="observacao"
                  placeholder="Ex.: Família com crianças, entrega no fim da tarde"
                  value={form.observacao}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div>
              <button type="submit" disabled={submitting}>
                {submitting ? "Registrando..." : "Registrar solicitação"}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="steps-section">
        <h3>Pedidos registrados ({solicitacoes.length})</h3>

        {loading ? (
          <p style={{ color: "#64748b" }}>Carregando solicitações...</p>
        ) : solicitacoes.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            Nenhuma solicitação de ajuda registrada até o momento.
          </p>
        ) : (
          <div className="steps-grid">
            {solicitacoes.map((sol) => (
              <article key={sol.id} className="doacao-card">
                <div>
                  <div className="doacao-card-badges">
                    <span className="badge-categoria">{sol.categoria}</span>
                    <span
                      className={`badge-status ${
                        sol.status === "Entregue" ? "disponivel" : "indisponivel"
                      }`}
                    >
                      {sol.status}
                    </span>
                  </div>

                  <div className="doacao-card-header">
                    <strong>{sol.itemNome}</strong>
                    <span className="badge-qtd">
                      {sol.quantidadeSolicitada} un.
                    </span>
                  </div>

                  <p className="doacao-card-doador">
                    <strong>Solicitante:</strong> {sol.solicitante}
                  </p>

                  {sol.observacao && (
                    <p className="doacao-card-desc">
                      <strong>Obs.:</strong> {sol.observacao}
                    </p>
                  )}
                </div>

                <div className="doacao-card-footer">
                  <small className="doacao-card-id">{sol.criadaEm}</small>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      onClick={() => handleAvancarStatus(sol)}
                    >
                      Avançar status
                    </button>
                    <button type="button" onClick={() => handleRemover(sol.id)}>
                      Excluir
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}