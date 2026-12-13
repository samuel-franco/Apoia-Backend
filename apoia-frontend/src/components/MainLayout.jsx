import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout({
  apiStatus,
  activeUser,
  onLogout,
  doacoesCount,
  childrenTop,
}) {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-tab active" : "nav-tab";

  return (
    <div className="app-container">
      <header className="top-header">
        <div>
          <h1>Apoia+</h1>
          <p>Plataforma de assistência social e conexão de doações.</p>
          {apiStatus && <div className="api-status">{apiStatus}</div>}
        </div>

        {activeUser && (
          <div className="user-box">
            <span>
              Olá, {activeUser.nome} ({activeUser.perfil})
            </span>
            <button type="button" onClick={onLogout}>
              Sair
            </button>
          </div>
        )}

        <nav className="nav-tabs" aria-label="Navegação principal">
          <NavLink to="/" end className={linkClass}>
            Início
          </NavLink>
          <NavLink to="/doacoes" className={linkClass}>
            Doações ({doacoesCount})
          </NavLink>
          <NavLink to="/beneficiarios" className={linkClass}>
            Beneficiários
          </NavLink>
          <NavLink to="/instituicoes" className={linkClass}>
            Instituições
          </NavLink>
          <NavLink to="/campanhas" className={linkClass}>
            Campanhas
          </NavLink>
          <NavLink to="/solicitacoes" className={linkClass}>
            Solicitações
          </NavLink>
        </nav>
      </header>

      {childrenTop}

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}