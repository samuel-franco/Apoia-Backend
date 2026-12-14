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
  totalDoacoes = 0,
  totalItens = 0,
  totalDoadores = 0,
  onIrParaDoacoes,
}) {
  const listaDoacoes = Array.isArray(doacoes) ? doacoes : [];
  const destaques = listaDoacoes
    .filter((d) => Number(d.quantidade) > 0)
    .slice(0, 3);

  return (
    <div className="home-editorial">
      {/* 1. Hero editorial amplo em #E8EEF5 com ilustração maior à direita */}
      <section className="editorial-hero">
        <div className="editorial-hero-copy">
          <span className="editorial-kicker">Impacto Social • ODS ONU</span>
          <h1>
            Conectando quem quer ajudar a <span>quem mais precisa</span>
          </h1>
          <p>
            O <strong>Apoia+</strong> centraliza o cadastro, acompanhamento e
            disponibilidade de doações essenciais para instituições e famílias
            em situação de vulnerabilidade.
          </p>
          <div className="editorial-hero-actions">
            <button
              type="button"
              className="editorial-btn-dark"
              onClick={onIrParaDoacoes}
            >
              Cadastrar ou Gerenciar Doações →
            </button>
          </div>
        </div>

        <div className="editorial-hero-art">
          <ServiceArtwork type="doacoes" size={168} />
        </div>
      </section>

      {/* 2. Faixa horizontal de destaque em verde-lima (#C8E963) */}
      <section className="lime-strip" aria-label="Indicadores e metas da plataforma">
        <div className="lime-strip-item">
          <strong>{totalDoacoes}</strong>
          <span>Registros ativos</span>
        </div>
        <span className="lime-strip-divider" aria-hidden="true" />
        <div className="lime-strip-item">
          <strong>{totalItens}</strong>
          <span>Itens disponíveis</span>
        </div>
        <span className="lime-strip-divider" aria-hidden="true" />
        <div className="lime-strip-item">
          <strong>{totalDoadores}</strong>
          <span>Doadores participando</span>
        </div>
        <span className="lime-strip-divider" aria-hidden="true" />
        <div className="lime-strip-badge">
          Agenda 2030 • Rede Solidária
        </div>
      </section>

      {/* 3. Seção centralizada sem caixa fechada */}
      <section className="editorial-services-section">
        <div className="editorial-section-head">
          <h2>Serviços da Plataforma</h2>
          <p>
            Acesse cada frente de assistência, cadastro e mobilização com
            fluxo direto e organizado.
          </p>
        </div>

        <div className="editorial-cards-grid">
          <Link to="/doacoes" className="editorial-service-card">
            <div className="editorial-card-art">
              <ServiceArtwork type="doacoes" size={68} />
            </div>
            <h3>Doações</h3>
            <p>
              Cadastre itens essenciais, acompanhe quantidades e gerencie o
              estoque disponível.
            </p>
          </Link>

          <Link to="/beneficiarios" className="editorial-service-card">
            <div className="editorial-card-art">
              <ServiceArtwork type="beneficiarios" size={68} />
            </div>
            <h3>Beneficiários</h3>
            <p>
              Registre famílias e pessoas atendidas, regiões de moradia e
              necessidades prioritárias.
            </p>
          </Link>

          <Link to="/instituicoes" className="editorial-service-card">
            <div className="editorial-card-art">
              <ServiceArtwork type="instituicoes" size={68} />
            </div>
            <h3>Instituições</h3>
            <p>
              Gerencie ONGs, abrigos e pontos de coleta parceiros na
              distribuição de apoios.
            </p>
          </Link>

          <Link to="/campanhas" className="editorial-service-card">
            <div className="editorial-card-art">
              <ServiceArtwork type="campanhas" size={68} />
            </div>
            <h3>Campanhas Solidárias</h3>
            <p>
              Organize campanhas temáticas de arrecadação e acompanhe o
              progresso das metas.
            </p>
          </Link>

          <Link to="/solicitacoes" className="editorial-service-card">
            <div className="editorial-card-art">
              <ServiceArtwork type="solicitacoes" size={68} />
            </div>
            <h3>Solicitações</h3>
            <p>
              Registre e acompanhe pedidos de doação enviados por
              beneficiários e instituições.
            </p>
          </Link>
        </div>
      </section>

      {/* Destaques de Doações */}
      <section className="editorial-highlights-section">
        <div className="editorial-highlights-header">
          <div>
            <h3>Doações Disponíveis em Destaque</h3>
            <p>Itens prontos para atendimento no catálogo atual.</p>
          </div>
          <button
            type="button"
            className="editorial-btn-outline"
            onClick={onIrParaDoacoes}
          >
            Gerenciar itens →
          </button>
        </div>

        {destaques.length === 0 ? (
          <div className="editorial-empty-box">
            Nenhuma doação disponível no momento. Clique em{" "}
            <strong>Cadastrar ou Gerenciar Doações</strong> para registrar a
            primeira.
          </div>
        ) : (
          <div className="editorial-highlights-grid">
            {destaques.map((doacao) => (
              <article key={doacao.id} className="editorial-highlight-card">
                <div className="editorial-highlight-top">
                  <ServiceArtwork
                    type={mapCategoriaToArtType(doacao.categoria)}
                    size={54}
                  />
                  <div className="editorial-highlight-tags">
                    <span className="editorial-tag-blue">
                      {doacao.categoria}
                    </span>
                    <span className="editorial-tag-lime">
                      {doacao.quantidade} un.
                    </span>
                  </div>
                </div>
                <h4>{doacao.item}</h4>
                <p>
                  <strong>Doador:</strong> {doacao.doador}
                </p>
                {doacao.descricao && (
                  <p className="editorial-highlight-desc">{doacao.descricao}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}