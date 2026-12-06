import { useEffect, useState } from "react";

const STORAGE_KEY = "apoia_plus_beneficiarios_v1";

const INICIAL_BENEFICIARIOS = [
  {
    id: 1,
    nome: "Família Souza Silva",
    contato: "(98) 99123-4567",
    regiao: "Vila Embratel",
    necessidades: "Alimentos não perecíveis e kit de higiene",
  },
  {
    id: 2,
    nome: "Maria das Graças Pereira",
    contato: "(98) 98876-5432",
    regiao: "Coroadinho",
    necessidades: "Agasalhos infantis e cobertores",
  },
];

const FORM_VAZIO = {
  nome: "",
  contato: "",
  regiao: "",
  necessidades: "",
};

function carregarBeneficiarios() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      const parsed = JSON.parse(salvo);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignora erro de leitura do storage
  }
  return INICIAL_BENEFICIARIOS;
}

export function BeneficiariosPage() {
  const [beneficiarios, setBeneficiarios] = useState(carregarBeneficiarios);
  const [form, setForm] = useState(FORM_VAZIO);
  const [busca, setBusca] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(beneficiarios));
    } catch {
      // Ignora erro de escrita no storage
    }
  }, [beneficiarios]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const novo = {
      id: Date.now(),
      nome: form.nome.trim(),
      contato: form.contato.trim(),
      regiao: form.regiao.trim(),
      necessidades: form.necessidades.trim(),
    };
    if (!novo.nome || !novo.regiao) return;

    setBeneficiarios((prev) => [novo, ...prev]);
    setForm(FORM_VAZIO);
    setAviso(`Beneficiário "${novo.nome}" cadastrado com sucesso.`);
  }

  function handleRemover(id) {
    setBeneficiarios((prev) => prev.filter((item) => item.id !== id));
    setAviso("Registro de beneficiário removido.");
  }

  const filtrados = beneficiarios.filter((b) => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return true;
    return (
      b.nome.toLowerCase().includes(termo) ||
      b.regiao.toLowerCase().includes(termo) ||
      b.necessidades.toLowerCase().includes(termo)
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
            <button type="submit">Cadastrar beneficiário</button>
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

        {filtrados.length === 0 ? (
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