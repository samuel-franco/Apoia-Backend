import { useEffect, useState } from "react";
import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

const STORAGE_KEY = "apoia_plus_campanhas_v1";

const CAMPANHAS_INICIAIS = [
  {
    id: 1,
    titulo: "Inverno Solidário",
    categoria: "Roupas",
    meta: 100,
    arrecadadoExtra: 10,
    descricao: "Arrecadação de agasalhos, cobertores e calçados para famílias em áreas de maior vulnerabilidade.",
  },
  {
    id: 2,
    titulo: "Prato Cheio na Comunidade",
    categoria: "Alimentos",
    meta: 150,
    arrecadadoExtra: 20,
    descricao: "Campanha contínua para montagem e entrega de cestas básicas e itens de alimentação.",
  },
];

const FORM_VAZIO = {
  titulo: "",
  categoria: "Alimentos",
  meta: 50,
  descricao: "",
};

function carregarCampanhas() {
  try {
    const salva = localStorage.getItem(STORAGE_KEY);
    if (salva) {
      const parsed = JSON.parse(salva);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignora erro de leitura do storage
  }
  return CAMPANHAS_INICIAIS;
}

export function CampanhasPage({ doacoes = [], onIrParaDoacoes }) {
  const [campanhas, setCampanhas] = useState(carregarCampanhas);
  const [form, setForm] = useState(FORM_VAZIO);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campanhas));
    } catch {
      // Ignora erro de escrita no storage
    }
  }, [campanhas]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "meta" ? Number(value) : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nova = {
      id: Date.now(),
      titulo: form.titulo.trim(),
      categoria: form.categoria,
      meta: Math.max(1, Number(form.meta) || 1),
      arrecadadoExtra: 0,
      descricao: form.descricao.trim(),
    };
    if (!nova.titulo) return;

    setCampanhas((prev) => [nova, ...prev]);
    setForm(FORM_VAZIO);
    setAviso(`Campanha "${nova.titulo}" criada com sucesso.`);
  }

  function handleRemover(id) {
    setCampanhas((prev) => prev.filter((item) => item.id !== id));
    setAviso("Campanha removida.");
  }

  function calcularArrecadado(campanha) {
    const doacoesDaCategoria = doacoes
      .filter((d) => d.categoria === campanha.categoria)
      .reduce((acc, d) => acc + (Number(d.quantidade) || 0), 0);
    return doacoesDaCategoria + (Number(campanha.arrecadadoExtra) || 0);
  }

  return (
    <div className="home-container">
      <section className="steps-section">
        <h2>Campanhas de Arrecadação</h2>
        <p style={{ color: "#475569", marginBottom: "16px" }}>
          Crie campanhas temáticas ou emergenciais com meta de unidades e
          acompanhe o progresso em relação às doações registradas.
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
              Nome da Campanha *
              <input
                type="text"
                name="titulo"
                required
                placeholder="Ex.: Volta às Aulas Solidário"
                value={form.titulo}
                onChange={handleChange}
              />
            </label>

            <label>
              Categoria Prioritária *
              <select
                name="categoria"
                value={form.categoria}
                onChange={handleChange}
              >
                {CATEGORIAS_DOACAO.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-row-2">
            <label>
              Meta de Unidades *
              <input
                type="number"
                name="meta"
                min="1"
                required
                value={form.meta}
                onChange={handleChange}
              />
            </label>

            <label>
              Descrição da Campanha
              <input
                type="text"
                name="descricao"
                placeholder="Objetivo, público-alvo ou prazo"
                value={form.descricao}
                onChange={handleChange}
              />
            </label>
          </div>

          <div>
            <button type="submit">Criar campanha</button>
          </div>
        </form>
      </section>

      <section className="steps-section">
        <h3>Campanhas ativas ({campanhas.length})</h3>

        {campanhas.length === 0 ? (
          <p style={{ color: "#64748b" }}>Nenhuma campanha cadastrada.</p>
        ) : (
          <div className="steps-grid">
            {campanhas.map((camp) => {
              const atual = calcularArrecadado(camp);
              const percentual = Math.min(
                100,
                Math.round((atual / Math.max(1, camp.meta)) * 100)
              );

              return (
                <article key={camp.id} className="doacao-card">
                  <div>
                    <div className="doacao-card-badges">
                      <span className="badge-categoria">{camp.categoria}</span>
                      <span className="badge-qtd">{percentual}% da meta</span>
                    </div>

                    <div className="doacao-card-header">
                      <strong>{camp.titulo}</strong>
                    </div>

                    {camp.descricao && (
                      <p className="doacao-card-desc">{camp.descricao}</p>
                    )}

                    <div className="campaign-progress-box">
                      <div className="campaign-progress-labels">
                        <span>
                          <strong>{atual}</strong> de <strong>{camp.meta}</strong> un.
                        </span>
                        <span>{percentual}%</span>
                      </div>
                      <div className="campaign-progress-track">
                        <div
                          className="campaign-progress-fill"
                          style={{ width: `${percentual}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="doacao-card-footer">
                    <button type="button" onClick={onIrParaDoacoes}>
                      Vincular doação
                    </button>
                    <button type="button" onClick={() => handleRemover(camp.id)}>
                      Remover
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}