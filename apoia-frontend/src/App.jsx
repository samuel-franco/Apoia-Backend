import { useEffect, useState } from "react";
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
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

  const navLinkClass = ({ isActive }) => `nav-btn ${isActive ? "active" : ""}`;

  return (
    <main style={{ maxWidth: "960px", margin: "0 auto", padding: "24px" }}>
      <header style={{ marginBottom: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1>Apoia+</h1>
            <p>Plataforma de assistência social e conexão de doações.</p>
            <small>
              <strong>Status da API:</strong> {apiStatus}
              {auth ? ` • Perfil ativo: ${auth.role}` : " • Visitante (sem login)"}
            </small>
          </div>

          <AuthPanel onAuthChange={handleAuthChange} />
        </div>

        <nav className="top-nav" aria-label="Navegação principal">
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
      </header>

      <FeedbackBanner feedback={feedback} onClose={() => setFeedback(null)} />

      <Routes>
        <Route
          path="/"
          element={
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

        <Route path="/beneficiarios" element={<BeneficiariosPage />} />
        <Route path="/instituicoes" element={<InstituicoesPage />} />
        <Route
          path="/campanhas"
          element={
            <CampanhasPage
              doacoes={doacoes}
              onIrParaDoacoes={() => navigate("/doacoes")}
            />
          }
        />
        <Route
          path="/solicitacoes"
          element={<SolicitacoesPage doacoes={doacoes} />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
