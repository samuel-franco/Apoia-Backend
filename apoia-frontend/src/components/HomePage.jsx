import { Link } from "react-router-dom";
import { ServiceArtwork } from "./ServiceArtwork";

function mapCategoriaToArtType(categoria) {
  const normalizada = (categoria || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalizada.includes("alimento")) return "alimentos";
  if (normalizada.includes("roupa")) return "roupas";
  if (normalizada.includes("higien")) return "higiene";
  if (normalizada.includes("movel")) return "moveis";
  return "outros";
}

export function HomePage({
  doacoes,
  onIrParaDoacoes,
}) {
  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];
  const destaques = listaDoacoes
    .filter((d) => Number(d.quantidade) > 0)
    .slice(0, 3);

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

      {/* Serviços com arte temática */}
      <section className="steps-section">
        <div className="section-header-inline">
          <h3>Serviços da Plataforma</h3>
          <span className="section-caption">Acesso rápido por módulo</span>
        </div>

        <div className="services-art-grid">
          <Link to="/doacoes" className="service-art-card">
            <ServiceArtwork type="doacoes" size={64} />
            <div>
              <h4>Doações</h4>
              <p>Cadastre itens essenciais e controle o estoque disponível.</p>
            </div>
          </Link>

          <Link to="/beneficiarios" className="service-art-card">
            <ServiceArtwork type="beneficiarios" size={64} />
            <div>
              <h4>Beneficiários</h4>
              <p>Acompanhe famílias atendidas, regiões e prioridades.</p>
            </div>
          </Link>

          <Link to="/instituicoes" className="service-art-card">
            <ServiceArtwork type="instituicoes" size={64} />
            <div>
              <h4>Instituições</h4>
              <p>Gerencie ONGs, abrigos e pontos de coleta parceiros.</p>
            </div>
          </Link>

          <Link to="/campanhas" className="service-art-card">
            <ServiceArtwork type="campanhas" size={64} />
            <div>
              <h4>Campanhas Solidárias</h4>
              <p>Crie campanhas temáticas e acompanhe metas de arrecadação.</p>
            </div>
          </Link>

          <Link to="/solicitacoes" className="service-art-card">
            <ServiceArtwork type="solicitacoes" size={64} />
            <div>
              <h4>Solicitações</h4>
              <p>Registre e acompanhe pedidos de apoio de forma organizada.</p>
            </div>
          </Link>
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
                <div className="doacao-card-top">
                  <ServiceArtwork
                    type={mapCategoriaToArtType(doacao.categoria)}
                    size={52}
                  />
                  <div className="doacao-card-badges">
                    <span className="badge-categoria">{doacao.categoria}</span>
                    <span className="badge-qtd">{doacao.quantidade} un.</span>
                  </div>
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