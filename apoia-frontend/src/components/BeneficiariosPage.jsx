import { useEffect, useState } from "react";
import {
  cadastrarBeneficiario,
  excluirBeneficiario,
  listarBeneficiarios,
} from "../services/modulosService";

const FORM_VAZIO = {
  nome: "",
  contato: "",
  regiao: "",
  necessidades: "",
};

export function BeneficiariosPage() {
  const [beneficiarios, setBeneficiarios] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [aviso, setAviso] = useState("");
  const [erro, setErro] = useState("");

  async function carregarBeneficiarios() {
    setLoading(true);
    setErro("");
    try {
      const lista = await listarBeneficiarios();
      setBeneficiarios(Array.isArray(lista) ? lista : []);
    } catch (error) {
      setErro(`Falha ao carregar beneficiários: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarBeneficiarios();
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
      contato: form.contato.trim(),
      regiao: form.regiao.trim(),
      necessidades: form.necessidades.trim(),
    };
    if (!payload.nome || !payload.regiao || !payload.necessidades) return;

    setSubmitting(true);
    try {
      const criado = await cadastrarBeneficiario(payload);
      setBeneficiarios((prev) => [criado, ...prev]);
      setForm(FORM_VAZIO);
      setAviso(`Beneficiário "${criado.nome}" cadastrado com sucesso.`);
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
      await excluirBeneficiario(id);
      setBeneficiarios((prev) => prev.filter((item) => item.id !== id));
      setAviso("Registro de beneficiário removido.");
    } catch (error) {
      setErro(`Não foi possível remover: ${error.message}`);
    }
  }

  const filtrados = beneficiarios.filter((b) => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return true;
    return (
      (b.nome || "").toLowerCase().includes(termo) ||
      (b.regiao || "").toLowerCase().includes(termo) ||
      (b.necessidades || "").toLowerCase().includes(termo)
    );
  });

  return (
    <div className="home-container">
      <section className="steps-section">
        <h2>Cadastro de Beneficiários</h2>
        <p style={{ color: "#475569", marginBottom: "16px" }}>
          Registre famílias ou pessoas atendidas, região de moradia e
          necessidades prioritárias.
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
              Nome / Família *
              <input
                type="text"
                name="nome"
                required
                placeholder="Ex.: Família Oliveira ou João Carlos"
                value={form.nome}
                onChange={handleChange}
              />
            </label>

            <label>
              Contato (Telefone / WhatsApp)
              <input
                type="text"
                name="contato"
                placeholder="Ex.: (98) 99999-0000"
                value={form.contato}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="form-row-2">
            <label>
              Região / Bairro *
              <input
                type="text"
                name="regiao"
                required
                placeholder="Ex.: Centro, Cohab, Vila Nova"
                value={form.regiao}
                onChange={handleChange}
              />
            </label>

            <label>
              Principais Necessidades *
              <input
                type="text"
                name="necessidades"
                required
                placeholder="Ex.: Cesta básica, roupas infantis, higiene"
                value={form.necessidades}
                onChange={handleChange}
              />
            </label>
          </div>

          <div>
            <button type="submit" disabled={submitting}>
              {submitting ? "Salvando..." : "Cadastrar beneficiário"}
            </button>
          </div>
        </form>
      </section>

      <section className="steps-section">
        <div className="list-toolbar">
          <h3>Beneficiários cadastrados ({filtrados.length})</h3>
          <input
            type="search"
            className="module-search"
            placeholder="Buscar por nome, região ou necessidade..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {loading ? (
          <p style={{ color: "#64748b" }}>Carregando beneficiários...</p>
        ) : filtrados.length === 0 ? (
          <p style={{ color: "#64748b" }}>Nenhum beneficiário encontrado.</p>
        ) : (
          <div className="steps-grid">
            {filtrados.map((b) => (
              <article key={b.id} className="doacao-card">
                <div>
                  <div className="doacao-card-badges">
                    <span className="badge-categoria">{b.regiao}</span>
                    <span className="badge-status disponivel">Ativo</span>
                  </div>
                  <div className="doacao-card-header">
                    <strong>{b.nome}</strong>
                  </div>
                  {b.contato && (
                    <p className="doacao-card-doador">
                      <strong>Contato:</strong> {b.contato}
                    </p>
                  )}
                  <p className="doacao-card-desc">
                    <strong>Necessidades:</strong> {b.necessidades}
                  </p>
                </div>

                <div className="doacao-card-footer">
                  <small className="doacao-card-id">Cadastro #{b.id}</small>
                  <button type="button" onClick={() => handleRemover(b.id)}>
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