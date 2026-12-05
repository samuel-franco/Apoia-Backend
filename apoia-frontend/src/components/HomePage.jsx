import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

export function HomePage({
  doacoes,
  totalDoacoes,
  totalItens,
  totalDoadores,
  onIrParaDoacoes,
  onFiltrarCategoriaNaHome,
}) {
  const destaques = doacoes.filter((d) => Number(d.quantidade) > 0).slice(0, 3);

  const resumoCategorias = CATEGORIAS_DOACAO.map((cat) => {
    const itensCat = doacoes.filter((d) => d.categoria === cat);
    const unidades = itensCat.reduce((acc, d) => acc + (Number(d.quantidade) || 0), 0);
    return { categoria: cat, registros: itensCat.length, unidades };
  });

  return (
    <div className="home-container">
      {/* Secção Hero */}
      <section className="hero-card">
        <span className="hero-badge">Impacto Social • ODS ONU</span>
        <h2>Conectando quem quer ajudar a quem mais precisa</h2>
        <p>
          O <strong>Apoia+</strong> centraliza o cadastro, acompanhamento e
          disponibilidade de doações essenciais para instituições e famílias
          em situação de vulnerabilidade.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn-primary-hero"
            onClick={onIrParaDoacoes}
          >
            Cadastrar ou Gerenciar Doações
          </button>
        </div>
      </section>

      {/* Indicadores sociais em tempo real */}
      <section className="metrics-grid">
        <div className="metric-card">
          <span className="metric-label">Registros Ativos</span>
          <strong className="metric-value">{totalDoacoes}</strong>
          <small>Doações cadastradas na plataforma</small>
        </div>

        <div className="metric-card">
          <span className="metric-label">Itens Disponíveis</span>
          <strong className="metric-value">{totalItens}</strong>
          <small>Unidades somadas para distribuição</small>
        </div>

        <div className="metric-card">
          <span className="metric-label">Doadores Participantes</span>
          <strong className="metric-value">{totalDoadores}</strong>
          <small>Pessoas ou instituições engajadas</small>
        </div>
      </section>

      {/* Resumo por Categoria */}
      <section className="steps-section">
        <div className="section-header-inline">
          <h3>Doações por Categoria</h3>
          <button type="button" className="link-action" onClick={onIrParaDoacoes}>
            Ver catálogo completo →
          </button>
        </div>

        <div className="category-summary-grid">
          {resumoCategorias.map((item) => (
            <button
              key={item.categoria}
              type="button"
              className="category-pill-card"
              onClick={() => onFiltrarCategoriaNaHome(item.categoria)}
            >
              <span className="cat-name">{item.categoria}</span>
              <strong className="cat-units">{item.unidades} un.</strong>
              <small>{item.registros} registro(s)</small>
            </button>
          ))}
        </div>
      </section>

      {/* Destaques Disponíveis */}
      <section className="steps-section">
        <div className="section-header-inline">
          <h3>Doações Disponíveis em Destaque</h3>
          <button type="button" className="link-action" onClick={onIrParaDoacoes}>
            Gerenciar itens →
          </button>
        </div>

        {destaques.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            Nenhuma doação disponível no momento. Clique em{" "}
            <strong>Cadastrar ou Gerenciar Doações</strong> para registrar a primeira!
          </p>
        ) : (
          <div className="steps-grid">
            {destaques.map((doacao) => (
              <div key={doacao.id} className="step-card">
                <div className="doacao-card-badges">
                  <span className="badge-categoria">{doacao.categoria}</span>
                  <span className="badge-qtd">{doacao.quantidade} un.</span>
                </div>
                <h4>{doacao.item}</h4>
                <p>
                  <strong>Doador:</strong> {doacao.doador}
                </p>
                {doacao.descricao && (
                  <p style={{ marginTop: "6px", fontSize: "0.85rem" }}>
                    {doacao.descricao}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}