export function HomePage({ totalDoacoes, totalItens, apiOnline, onIrParaDoacoes }) {
  return (
    <div className="home-container">
      {/* Seção Hero */}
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
            Acessar Painel de Doações
          </button>
        </div>
      </section>

      {/* Indicadores em tempo real */}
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
          <span className="metric-label">Servidor Back-End</span>
          <strong className={`metric-value ${apiOnline ? "status-ok" : "status-off"}`}>
            {apiOnline ? "Online" : "Offline"}
          </strong>
          <small>Integração REST com Spring Boot</small>
        </div>
      </section>

      {/* Como funciona (estrutura modular para expansão) */}
      <section className="steps-section">
        <h3>Como funciona a plataforma</h3>
        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">1</span>
            <h4>Cadastre a Doação</h4>
            <p>
              Informe o item, a instituição ou doador responsável e a quantidade
              disponível.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">2</span>
            <h4>Acompanhe e Atualize</h4>
            <p>
              Consulte registros por ID, edite quantidades ou atualize detalhes
              conforme a triagem.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">3</span>
            <h4>Expansão Contínua</h4>
            <p>
              Arquitetura modular pronta para receber novas páginas, filtros e
              indicadores.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}