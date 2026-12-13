import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  atualizarDoacao,
  buscarDoacaoPorId,
  cadastrarDoacao,
  excluirDoacao,
  listarDoacoes,
  verificarStatusApi,
} from "./services/doacoesService";
import { getAuthData } from "./services/api";
import AuthPanel from "./components/AuthPanel";
import { FeedbackBanner } from "./components/FeedbackBanner";
import { PageHeader } from "./components/PageHeader";
import { HomePage } from "./components/HomePage";
import { DoacoesPage } from "./components/DoacoesPage";
import { BeneficiariosPage } from "./components/BeneficiariosPage";
import { InstituicoesPage } from "./components/InstituicoesPage";
import { CampanhasPage } from "./components/CampanhasPage";
import { SolicitacoesPage } from "./components/SolicitacoesPage";
import {
  enriquecerDoacao,
  removerMetaDoacao,
  salvarMetaDoacao,
} from "./utils/doacaoMeta";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function ModulePage({ breadcrumbLabel, badge, title, subtitle, children }) {
  return (
    <div className="full-page">
      <PageHeader
        breadcrumbLabel={breadcrumbLabel}
        badge={badge}
        title={title}
        subtitle={subtitle}
      />
      <div className="page-container">{children}</div>
    </div>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(() => getAuthData());
  const [doacoes, setDoacoes] = useState([]);
  const [apiStatus, setApiStatus] = useState("Verificando API...");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingDoacao, setEditingDoacao] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [buscaTexto, setBuscaTexto] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [feedback, setFeedback] = useState(null);

  async function carregarDados() {
    setLoading(true);
    try {
      const [statusMsg, lista] = await Promise.all([
        verificarStatusApi(),
        listarDoacoes(),
      ]);
      setApiStatus(statusMsg);
      const enriquecidas = Array.isArray(lista)
        ? lista.map(enriquecerDoacao)
        : [];
      setDoacoes(enriquecidas);
    } catch (error) {
      setApiStatus("API indisponível");
      setFeedback({
        type: "error",
        message: `Falha ao conectar com o Back-end: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function handleAuthChange(novoAuth) {
    setAuth(novoAuth);
    if (novoAuth) {
      const identificador = novoAuth.nome || novoAuth.name || novoAuth.email;
      setFeedback({
        type: "success",
        message: `Sessão iniciada como ${identificador} (${novoAuth.role}).`,
      });
    } else {
      setEditingDoacao(null);
      setFeedback({
        type: "info",
        message: "Sessão encerrada.",
      });
    }
  }

  async function handleSaveDoacao(payload, meta = {}) {
    setSubmitting(true);
    setFeedback(null);
    try {
      if (editingDoacao) {
        const atualizada = await atualizarDoacao(editingDoacao.id, payload);
        salvarMetaDoacao(atualizada.id, meta);
        const enriquecida = enriquecerDoacao({ ...atualizada, ...meta });
        setDoacoes((prev) =>
          prev.map((item) => (item.id === enriquecida.id ? enriquecida : item))
        );
        setEditingDoacao(null);
        setFeedback({
          type: "success",
          message: `Doação #${enriquecida.id} atualizada com sucesso.`,
        });
      } else {
        const criada = await cadastrarDoacao(payload);
        salvarMetaDoacao(criada.id, meta);
        const enriquecida = enriquecerDoacao({ ...criada, ...meta });
        setDoacoes((prev) => [...prev, enriquecida]);
        setFeedback({
          type: "success",
          message: `Doação "${enriquecida.item}" cadastrada com sucesso.`,
        });
      }
      return true;
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Não foi possível salvar: ${error.message}`,
      });
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteDoacao(id) {
    setDeletingId(id);
    setFeedback(null);
    try {
      await excluirDoacao(id);
      removerMetaDoacao(id);
      setDoacoes((prev) => prev.filter((item) => item.id !== id));
      if (editingDoacao?.id === id) {
        setEditingDoacao(null);
      }
      setFeedback({
        type: "success",
        message: `Doação #${id} excluída.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao excluir doação #${id}: ${error.message}`,
      });
    } finally {
      setDeletingId(null);
    }
  }

  async function handleBuscarPorId(event) {
    event.preventDefault();
    const idLimpo = searchId.trim();
    if (!idLimpo) {
      carregarDados();
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const encontrada = await buscarDoacaoPorId(idLimpo);
      setDoacoes(encontrada ? [enriquecerDoacao(encontrada)] : []);
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Busca por ID #${idLimpo}: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  }

  const totalItens = doacoes.reduce(
    (soma, item) => soma + (Number(item.quantidade) || 0),
    0
  );

  const totalDoadores = new Set(
    doacoes
      .map((item) => (item.doador || "").trim().toLowerCase())
      .filter(Boolean)
  ).size;

  const doacoesFiltradas = doacoes.filter((doacao) => {
    const bateCategoria =
      categoriaFiltro === "Todas" || doacao.categoria === categoriaFiltro;
    const termo = buscaTexto.trim().toLowerCase();
    const bateTexto =
      !termo ||
      (doacao.item || "").toLowerCase().includes(termo) ||
      (doacao.doador || "").toLowerCase().includes(termo) ||
      (doacao.descricao || "").toLowerCase().includes(termo);
    return bateCategoria && bateTexto;
  });

  const navLinkClass = ({ isActive }) =>
    `site-nav-link ${isActive ? "active" : ""}`;

  return (
    <div className="site-shell">
      <ScrollToTop />

      {/* Barra de navegação global (Navbar) */}
      <header className="site-navbar">
        <div className="site-navbar-inner">
          <div className="site-brand-group">
            <Link to="/" className="site-brand">
              Apoia+
            </Link>
            <span className="site-api-pill" title="Estado da API">
              {apiStatus}
            </span>
          </div>

          <nav className="site-nav" aria-label="Menu principal">
            <NavLink to="/" end className={navLinkClass}>
              Início
            </NavLink>
            <NavLink to="/doacoes" className={navLinkClass}>
              Doações ({doacoes.length})
            </NavLink>
            <NavLink to="/beneficiarios" className={navLinkClass}>
              Beneficiários
            </NavLink>
            <NavLink to="/instituicoes" className={navLinkClass}>
              Instituições
            </NavLink>
            <NavLink to="/campanhas" className={navLinkClass}>
              Campanhas
            </NavLink>
            <NavLink to="/solicitacoes" className={navLinkClass}>
              Solicitações
            </NavLink>
          </nav>

          <div className="site-auth-area">
            <AuthPanel onAuthChange={handleAuthChange} />
          </div>
        </div>
      </header>

      {feedback && (
        <div className="page-container" style={{ paddingTop: "16px", paddingBottom: 0 }}>
          <FeedbackBanner feedback={feedback} onClose={() => setFeedback(null)} />
        </div>
      )}

      {/* Conteúdo principal de cada página */}
      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <div className="full-page">
                <div className="page-container">
                  <HomePage
                    doacoes={doacoes}
                    totalDoacoes={doacoes.length}
                    totalItens={totalItens}
                    totalDoadores={totalDoadores}
                    onIrParaDoacoes={() => navigate("/doacoes")}
                    onFiltrarCategoriaNaHome={(cat) => {
                      setCategoriaFiltro(cat);
                      navigate("/doacoes");
                    }}
                  />
                </div>
              </div>
            }
          />

          <Route
            path="/doacoes"
            element={
              <DoacoesPage
                doacoes={doacoes}
                doacoesFiltradas={doacoesFiltradas}
                editingDoacao={editingDoacao}
                setEditingDoacao={setEditingDoacao}
                handleSaveDoacao={handleSaveDoacao}
                submitting={submitting}
                searchId={searchId}
                setSearchId={setSearchId}
                handleBuscarPorId={handleBuscarPorId}
                buscaTexto={buscaTexto}
                setBuscaTexto={setBuscaTexto}
                categoriaFiltro={categoriaFiltro}
                setCategoriaFiltro={setCategoriaFiltro}
                carregarDados={carregarDados}
                loading={loading}
                handleDeleteDoacao={handleDeleteDoacao}
                deletingId={deletingId}
              />
            }
          />

          <Route
            path="/beneficiarios"
            element={
              <ModulePage
                breadcrumbLabel="Beneficiários"
                badge="Cadastro Social"
                title="Beneficiários"
                subtitle="Cadastre e acompanhe famílias e pessoas atendidas pelos programas de assistência social."
              >
                <BeneficiariosPage />
              </ModulePage>
            }
          />

          <Route
            path="/instituicoes"
            element={
              <ModulePage
                breadcrumbLabel="Instituições"
                badge="Rede Parceira"
                title="Instituições"
                subtitle="Gerencie ONGs, abrigos e entidades parceiras responsáveis pela distribuição de doações."
              >
                <InstituicoesPage />
              </ModulePage>
            }
          />

          <Route
            path="/campanhas"
            element={
              <ModulePage
                breadcrumbLabel="Campanhas"
                badge="Mobilização"
                title="Campanhas Solidárias"
                subtitle="Organize campanhas temáticas de arrecadação e acompanhe o engajamento da comunidade."
              >
                <CampanhasPage
                  doacoes={doacoes}
                  onIrParaDoacoes={() => navigate("/doacoes")}
                />
              </ModulePage>
            }
          />

          <Route
            path="/solicitacoes"
            element={
              <ModulePage
                breadcrumbLabel="Solicitações"
                badge="Atendimento"
                title="Solicitações de Apoio"
                subtitle="Registre e acompanhe pedidos de doação enviados por beneficiários e instituições."
              >
                <SolicitacoesPage doacoes={doacoes} />
              </ModulePage>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="page-container site-footer-inner">
          <span>
            <strong>Apoia+</strong> • Plataforma de assistência social e conexão de doações
          </span>
          <span>
            {auth ? `Conectado como ${auth.role}` : "Modo visitante"}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}