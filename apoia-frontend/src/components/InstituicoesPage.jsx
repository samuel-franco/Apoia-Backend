import { useEffect, useState } from "react";
import {
  cadastrarInstituicao,
  excluirInstituicao,
  listarInstituicoes,
} from "../services/modulosService";

const FORM_VAZIO = {
  nome: "",
  endereco: "",
  atuacao: "",
  itensPrioritarios: "",
};

export function InstituicoesPage() {
  const [instituicoes, setInstituicoes] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [aviso, setAviso] = useState("");
  const [erro, setErro] = useState("");

  async function carregarInstituicoes() {
    setLoading(true);
    setErro("");
    try {
      const lista = await listarInstituicoes();
      setInstituicoes(Array.isArray(lista) ? lista : []);
    } catch (error) {
      setErro(`Falha ao carregar instituições: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarInstituicoes();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");
    setAviso("");

    const payload = {
      nome: form.nome.trim(),
      endereco: form.endereco.trim(),
      atuacao: form.atuacao.trim(),
      itensPrioritarios: form.itensPrioritarios.trim(),
    };
    if (!payload.nome || !payload.endereco || !payload.atuacao || !payload.itensPrioritarios) {
      return;
    }

    setSubmitting(true);
    try {
      const criada = await cadastrarInstituicao(payload);
      setInstituicoes((prev) => [criada, ...prev]);
      setForm(FORM_VAZIO);
      setAviso(`Instituição "${criada.nome}" cadastrada com sucesso.`);
    } catch (error) {
      setErro(`Não foi possível cadastrar: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRemover(id) {
    setErro("");
    setAviso("");
    try {
      await excluirInstituicao(id);
      setInstituicoes((prev) => prev.filter((item) => item.id !== id));
      setAviso("Instituição removida.");
    } catch (error) {
      setErro(`Não foi possível remover: ${error.message}`);
    }
  }

  const filtradas = instituicoes.filter((inst) => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return true;
    return (
      (inst.nome || "").toLowerCase().includes(termo) ||
      (inst.endereco || "").toLowerCase().includes(termo) ||
      (inst.atuacao || "").toLowerCase().includes(termo) ||
      (inst.itensPrioritarios || "").toLowerCase().includes(termo)
    );
  });

  return (
    <div className="home-container">
      <section className="steps-section">
        <h2>Cadastro de Instituições e Pontos de Coleta</h2>
        <p style={{ color: "#475569", marginBottom: "16px" }}>
          Cadastre ONGs, abrigos e centros parceiros com endereço, área de
          atuação e itens prioritários.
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

        <form onSubmit={handleSubmit} className="module-form">
          <div className="form-row-2">
            <label>
              Nome da Instituição *
              <input
                type="text"
                name="nome"
                required
                placeholder="Ex.: Abrigo Luz do Amanhã"
                value={form.nome}
                onChange={handleChange}
              />
            </label>

            <label>
              Área de Atuação *
              <input
                type="text"
                name="atuacao"
                required
                placeholder="Ex.: Assistência alimentar, apoio infantil"
                value={form.atuacao}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="form-row-2">
            <label>
              Endereço / Ponto de Coleta *
              <input
                type="text"
                name="endereco"
                required
                placeholder="Ex.: Rua 10, nº 55 - Bairro"
                value={form.endereco}
                onChange={handleChange}
              />
            </label>

            <label>
              Itens Prioritários *
              <input
                type="text"
                name="itensPrioritarios"
                required
                placeholder="Ex.: Cestas básicas, fraldas, cobertores"
                value={form.itensPrioritarios}
                onChange={handleChange}
              />
            </label>
          </div>

          <div>
            <button type="submit" disabled={submitting}>
              {submitting ? "Salvando..." : "Cadastrar instituição"}
            </button>
          </div>
        </form>
      </section>

      <section className="steps-section">
        <div className="list-toolbar">
          <h3>Instituições parceiras ({filtradas.length})</h3>
          <input
            type="search"
            className="module-search"
            placeholder="Buscar por nome, endereço ou item prioritário..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {loading ? (
          <p style={{ color: "#64748b" }}>Carregando instituições...</p>
        ) : filtradas.length === 0 ? (
          <p style={{ color: "#64748b" }}>Nenhuma instituição encontrada.</p>
        ) : (
          <div className="steps-grid">
            {filtradas.map((inst) => (
              <article key={inst.id} className="doacao-card">
                <div>
                  <div className="doacao-card-badges">
                    <span className="badge-categoria">Parceira</span>
                    <span className="badge-status disponivel">Ativa</span>
                  </div>
                  <div className="doacao-card-header">
                    <strong>{inst.nome}</strong>
                  </div>
                  <p className="doacao-card-doador">
                    <strong>Atuação:</strong> {inst.atuacao}
                  </p>
                  <p className="doacao-card-desc">
                    <strong>Endereço:</strong> {inst.endereco}
                  </p>
                  <p className="doacao-card-desc">
                    <strong>Prioridades:</strong> {inst.itensPrioritarios}
                  </p>
                </div>

                <div className="doacao-card-footer">
                  <small className="doacao-card-id">ID #{inst.id}</small>
                  <button type="button" onClick={() => handleRemover(inst.id)}>
                    Remover
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}