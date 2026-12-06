import { useEffect, useState } from "react";

const STORAGE_KEY = "apoia_plus_instituicoes_v1";

const INICIAL_INSTITUICOES = [
  {
    id: 1,
    nome: "Casa de Acolhida Esperança",
    endereco: "Rua das Flores, 240 - Centro",
    atuacao: "Acolhimento e alimentação comunitária",
    itensPrioritarios: "Alimentos não perecíveis, leite e material de limpeza",
  },
  {
    id: 2,
    nome: "Projeto Mãos que Aquecem",
    endereco: "Av. Principal, 1080 - Tirirical",
    atuacao: "Apoio social e distribuição de vestuário",
    itensPrioritarios: "Agasalhos, cobertores e calçados",
  },
];

const FORM_VAZIO = {
  nome: "",
  endereco: "",
  atuacao: "",
  itensPrioritarios: "",
};

function carregarInstituicoes() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      const parsed = JSON.parse(salvo);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignora erro de leitura do storage
  }
  return INICIAL_INSTITUICOES;
}

export function InstituicoesPage() {
  const [instituicoes, setInstituicoes] = useState(carregarInstituicoes);
  const [form, setForm] = useState(FORM_VAZIO);
  const [busca, setBusca] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(instituicoes));
    } catch {
      // Ignora erro de escrita no storage
    }
  }, [instituicoes]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nova = {
      id: Date.now(),
      nome: form.nome.trim(),
      endereco: form.endereco.trim(),
      atuacao: form.atuacao.trim(),
      itensPrioritarios: form.itensPrioritarios.trim(),
    };
    if (!nova.nome || !nova.endereco) return;

    setInstituicoes((prev) => [nova, ...prev]);
    setForm(FORM_VAZIO);
    setAviso(`Instituição "${nova.nome}" cadastrada com sucesso.`);
  }

  function handleRemover(id) {
    setInstituicoes((prev) => prev.filter((item) => item.id !== id));
    setAviso("Instituição removida.");
  }

  const filtradas = instituicoes.filter((inst) => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return true;
    return (
      inst.nome.toLowerCase().includes(termo) ||
      inst.endereco.toLowerCase().includes(termo) ||
      inst.atuacao.toLowerCase().includes(termo) ||
      inst.itensPrioritarios.toLowerCase().includes(termo)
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
            <button type="submit">Cadastrar instituição</button>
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

        {filtradas.length === 0 ? (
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