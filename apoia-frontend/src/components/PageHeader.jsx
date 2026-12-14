import { Link } from "react-router-dom";

export function PageHeader({ title, subtitle, breadcrumbLabel, badge, actions }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <div className="page-top-bar">
          <Link to="/" className="back-home-btn">
            <span aria-hidden="true">←</span>
            <span>Voltar para o Início</span>
          </Link>

          {breadcrumbLabel && (
            <span className="current-route-label">{breadcrumbLabel}</span>
          )}
        </div>

        <div className="page-hero-row">
          <div>
            {badge && <span className="page-badge">{badge}</span>}
            <h1 className="page-title">{title}</h1>
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>

          {actions && <div className="page-actions">{actions}</div>}
        </div>
      </div>
    </section>
  );
}