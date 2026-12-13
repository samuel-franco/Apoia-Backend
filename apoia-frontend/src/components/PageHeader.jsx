import { Link } from "react-router-dom";

export function PageHeader({ title, subtitle, breadcrumbLabel, badge, actions }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <nav className="breadcrumb" aria-label="Caminho da página">
          <Link to="/">Início</Link>
          {breadcrumbLabel && (
            <>
              <span>/</span>
              <span>{breadcrumbLabel}</span>
            </>
          )}
        </nav>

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