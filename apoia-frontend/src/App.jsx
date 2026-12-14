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
import {
  atualizarBeneficiario,
  cadastrarBeneficiario,
  excluirBeneficiario,
  listarBeneficiarios,
} from "./services/beneficiariosService";
import {
  atualizarInstituicao,
  cadastrarInstituicao,
  excluirInstituicao,
  listarInstituicoes,
} from "./services/instituicoesService";
import {
  atualizarCampanha,
  cadastrarCampanha,
  excluirCampanha,
  listarCampanhas,
} from "./services/campanhasService";
import {
  atualizarSolicitacao,
  cadastrarSolicitacao,
  excluirSolicitacao,
  listarSolicitacoes,
} from "./services/solicitacoesService";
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
  CATEGORIAS_DOACAO,
  enriquecerDoacao,
  removerMetaDoacao,
  salvarMetaDoacao,
} from "./utils/doacaoMeta";

const EMPTY_BENEFICIARIO = {
  nome: "",
  contato: "",
  regiao: "",
  necessidades: "",
};

const EMPTY_INSTITUICAO = {
  nome: "",
  endereco: "",
  atuacao: "",
  itensPrioritarios: "",
};

const EMPTY_CAMPANHA = {
  titulo: "",
  categoria: CATEGORIAS_DOACAO?.[0] || "Alimentos",
  meta: 50,
  arrecadadoExtra: 0,
  descricao: "",
};

const EMPTY_SOLICITACAO = {
  doacaoId: "",
  solicitante: "",
  tipoSolicitante: "Beneficiário",
  quantidadeSolicitada: 1,
  observacao: "",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function ModulePage({ children }) {
  return (
    <div className="full-page">
      <div className="page-container">{children}</div>
    </div>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(() => getAuthData());
  const [apiStatus, setApiStatus] = useState("Verificando API...");
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);

  // Doações
  const [doacoes, setDoacoes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingDoacao, setEditingDoacao] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [buscaTexto, setBuscaTexto] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");

  // Beneficiários
  const [beneficiarios, setBeneficiarios] = useState([]);
  const [benefForm, setBenefForm] = useState(EMPTY_BENEFICIARIO);
  const [editingBenefId, setEditingBenefId] = useState(null);
  const [benefBusca, setBenefBusca] = useState("");
  const [benefSubmitting, setBenefSubmitting] = useState(false);
  const [benefDeletingId, setBenefDeletingId] = useState(null);

  // Instituições
  const [instituicoes, setInstituicoes] = useState([]);
  const [instForm, setInstForm] = useState(EMPTY_INSTITUICAO);
  const [editingInstId, setEditingInstId] = useState(null);
  const [instBusca, setInstBusca] = useState("");
  const [instSubmitting, setInstSubmitting] = useState(false);
  const [instDeletingId, setInstDeletingId] = useState(null);

  // Campanhas
  const [campanhas, setCampanhas] = useState([]);
  const [campForm, setCampForm] = useState(EMPTY_CAMPANHA);
  const [editingCampId, setEditingCampId] = useState(null);
  const [campBusca, setCampBusca] = useState("");
  const [campSubmitting, setCampSubmitting] = useState(false);
  const [campDeletingId, setCampDeletingId] = useState(null);

  // Solicitações
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [solicForm, setSolicForm] = useState(EMPTY_SOLICITACAO);
  const [solicBusca, setSolicBusca] = useState("");
  const [solicSubmitting, setSolicSubmitting] = useState(false);
  const [solicDeletingId, setSolicDeletingId] = useState(null);

  async function carregarDados() {
    setLoading(true);
    try {
      const [statusMsg, listaDoacoes] = await Promise.all([
        verificarStatusApi(),
        listarDoacoes(),
      ]);
      setApiStatus(statusMsg);
      const enriquecidas = Array.isArray(listaDoacoes)
        ? listaDoacoes.map(enriquecerDoacao)
        : [];
      setDoacoes(enriquecidas);

      const results = await Promise.allSettled([
        listarBeneficiarios(),
        listarInstituicoes(),
        listarCampanhas(),
        listarSolicitacoes(),
      ]);

      if (results[0].status === "fulfilled" && Array.isArray(results[0].value)) {
        setBeneficiarios(results[0].value);
      }
      if (results[1].status === "fulfilled" && Array.isArray(results[1].value)) {
        setInstituicoes(results[1].value);
      }
      if (results[2].status === "fulfilled" && Array.isArray(results[2].value)) {
        setCampanhas(results[2].value);
      }
      if (results[3].status === "fulfilled" && Array.isArray(results[3].value)) {
        setSolicitacoes(results[3].value);
      }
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
      carregarDados();
    } else {
      setEditingDoacao(null);
      setEditingBenefId(null);
      setEditingInstId(null);
      setEditingCampId(null);
      setFeedback({
        type: "info",
        message: "Sessão encerrada.",
      });
    }
  }

  // --- DOAÇÕES ---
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
      if (editingDoacao?.id === id) setEditingDoacao(null);
      setFeedback({ type: "success", message: `Doação #${id} excluída.` });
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

  // --- BENEFICIÁRIOS ---
  async function handleSubmitBeneficiario(e) {
    e.preventDefault();
    setBenefSubmitting(true);
    setFeedback(null);
    try {
      const payload = {
        nome: (benefForm.nome || "").trim(),
        contato: (benefForm.contato || "").trim(),
        regiao: (benefForm.regiao || "").trim(),
        necessidades: (benefForm.necessidades || "").trim(),
      };
      if (editingBenefId) {
        const atualizado = await atualizarBeneficiario(editingBenefId, payload);
        setBeneficiarios((prev) =>
          prev.map((b) => (b.id === editingBenefId ? atualizado : b))
        );
        setEditingBenefId(null);
        setFeedback({
          type: "success",
          message: `Beneficiário #${atualizado.id} atualizado com sucesso.`,
        });
      } else {
        const criado = await cadastrarBeneficiario(payload);
        setBeneficiarios((prev) => [...prev, criado]);
        setFeedback({
          type: "success",
          message: `Beneficiário "${criado.nome}" cadastrado com sucesso.`,
        });
      }
      setBenefForm(EMPTY_BENEFICIARIO);
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao salvar beneficiário: ${error.message}`,
      });
    } finally {
      setBenefSubmitting(false);
    }
  }

  function handleEditBeneficiario(item) {
    setEditingBenefId(item.id);
    setBenefForm({
      nome: item.nome || "",
      contato: item.contato || "",
      regiao: item.regiao || "",
      necessidades: item.necessidades || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteBeneficiario(id) {
    setBenefDeletingId(id);
    setFeedback(null);
    try {
      await excluirBeneficiario(id);
      setBeneficiarios((prev) => prev.filter((b) => b.id !== id));
      if (editingBenefId === id) {
        setEditingBenefId(null);
        setBenefForm(EMPTY_BENEFICIARIO);
      }
      setFeedback({ type: "success", message: `Beneficiário #${id} excluído.` });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao excluir beneficiário #${id}: ${error.message}`,
      });
    } finally {
      setBenefDeletingId(null);
    }
  }

  // --- INSTITUIÇÕES ---
  async function handleSubmitInstituicao(e) {
    e.preventDefault();
    setInstSubmitting(true);
    setFeedback(null);
    try {
      const atuacaoValor = (
        instForm.atuacao ??
        instForm.areaAtuacao ??
        instForm.area_atuacao ??
        ""
      ).trim();

      const payload = {
        nome: (instForm.nome || "").trim(),
        endereco: (instForm.endereco || "").trim(),
        atuacao: atuacaoValor,
        itensPrioritarios: (
          instForm.itensPrioritarios ??
          instForm.itens_prioritarios ??
          ""
        ).trim(),
      };

      if (editingInstId) {
        const atualizada = await atualizarInstituicao(editingInstId, payload);
        setInstituicoes((prev) =>
          prev.map((i) => (i.id === editingInstId ? atualizada : i))
        );
        setEditingInstId(null);
        setFeedback({
          type: "success",
          message: `Instituição #${atualizada.id} atualizada com sucesso.`,
        });
      } else {
        const criada = await cadastrarInstituicao(payload);
        setInstituicoes((prev) => [...prev, criada]);
        setFeedback({
          type: "success",
          message: `Instituição "${criada.nome}" cadastrada com sucesso.`,
        });
      }
      setInstForm(EMPTY_INSTITUICAO);
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao salvar instituição: ${error.message}`,
      });
    } finally {
      setInstSubmitting(false);
    }
  }

  function handleEditInstituicao(item) {
    setEditingInstId(item.id);
    setInstForm({
      nome: item.nome || "",
      endereco: item.endereco || "",
      atuacao: item.atuacao ?? item.areaAtuacao ?? item.area_atuacao ?? "",
      itensPrioritarios:
        item.itensPrioritarios ?? item.itens_prioritarios ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteInstituicao(id) {
    setInstDeletingId(id);
    setFeedback(null);
    try {
      await excluirInstituicao(id);
      setInstituicoes((prev) => prev.filter((i) => i.id !== id));
      if (editingInstId === id) {
        setEditingInstId(null);
        setInstForm(EMPTY_INSTITUICAO);
      }
      setFeedback({ type: "success", message: `Instituição #${id} excluída.` });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao excluir instituição #${id}: ${error.message}`,
      });
    } finally {
      setInstDeletingId(null);
    }
  }

  // --- CAMPANHAS ---
  async function handleSubmitCampanha(e) {
    e.preventDefault();
    setCampSubmitting(true);
    setFeedback(null);
    try {
      const tituloValor = (campForm.titulo ?? campForm.nome ?? "").trim();

      const payload = {
        titulo: tituloValor,
        categoria: campForm.categoria || "Alimentos",
        meta: Math.max(1, Number(campForm.meta) || 1),
        arrecadadoExtra: Math.max(0, Number(campForm.arrecadadoExtra) || 0),
        descricao: (campForm.descricao || "").trim(),
      };

      if (editingCampId) {
        const atualizada = await atualizarCampanha(editingCampId, payload);
        setCampanhas((prev) =>
          prev.map((c) => (c.id === editingCampId ? atualizada : c))
        );
        setEditingCampId(null);
        setFeedback({
          type: "success",
          message: `Campanha #${atualizada.id} atualizada com sucesso.`,
        });
      } else {
        const criada = await cadastrarCampanha(payload);
        setCampanhas((prev) => [...prev, criada]);
        setFeedback({
          type: "success",
          message: `Campanha "${criada.titulo || criada.nome}" criada com sucesso.`,
        });
      }
      setCampForm(EMPTY_CAMPANHA);
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao salvar campanha: ${error.message}`,
      });
    } finally {
      setCampSubmitting(false);
    }
  }

  function handleEditCampanha(item) {
    setEditingCampId(item.id);
    setCampForm({
      titulo: item.titulo || item.nome || "",
      categoria: item.categoria || "Alimentos",
      meta: item.meta || 50,
      arrecadadoExtra: item.arrecadadoExtra ?? 0,
      descricao: item.descricao || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteCampanha(id) {
    setCampDeletingId(id);
    setFeedback(null);
    try {
      await excluirCampanha(id);
      setCampanhas((prev) => prev.filter((c) => c.id !== id));
      if (editingCampId === id) {
        setEditingCampId(null);
        setCampForm(EMPTY_CAMPANHA);
      }
      setFeedback({ type: "success", message: `Campanha #${id} excluída.` });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao excluir campanha #${id}: ${error.message}`,
      });
    } finally {
      setCampDeletingId(null);
    }
  }

  // --- SOLICITAÇÕES ---
  async function handleSubmitSolicitacao(e) {
    e.preventDefault();
    setSolicSubmitting(true);
    setFeedback(null);
    try {
      const doacaoAlvo =
        doacoes.find((d) => String(d.id) === String(solicForm.doacaoId)) ||
        doacoes[0];
      const payload = {
        doacaoId: doacaoAlvo?.id ?? null,
        itemNome: doacaoAlvo?.item || "Item solidário",
        categoria: doacaoAlvo?.categoria || "Outros",
        solicitante: (solicForm.solicitante || "").trim(),
        tipoSolicitante: solicForm.tipoSolicitante || "Beneficiário",
        quantidadeSolicitada: Math.max(
          1,
          Number(solicForm.quantidadeSolicitada) || 1
        ),
        observacao: (solicForm.observacao || "").trim(),
        status: "Pendente",
      };
      const criada = await cadastrarSolicitacao(payload);
      setSolicitacoes((prev) => [...prev, criada]);
      setSolicForm((prev) => ({
        ...EMPTY_SOLICITACAO,
        doacaoId: prev.doacaoId,
        tipoSolicitante: prev.tipoSolicitante,
      }));
      setFeedback({
        type: "success",
        message: `Solicitação registrada com sucesso.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao registrar solicitação: ${error.message}`,
      });
    } finally {
      setSolicSubmitting(false);
    }
  }

  async function handleStatusSolicitacao(id, novoStatus) {
    setFeedback(null);
    try {
      const atual = solicitacoes.find((s) => s.id === id);
      const atualizada = await atualizarSolicitacao(id, {
        ...(atual || {}),
        status: novoStatus,
      });
      setSolicitacoes((prev) =>
        prev.map((s) => (s.id === id ? atualizada : s))
      );
      setFeedback({
        type: "success",
        message: `Status da solicitação #${id} atualizado para "${novoStatus}".`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao atualizar solicitação #${id}: ${error.message}`,
      });
    }
  }

  async function handleDeleteSolicitacao(id) {
    setSolicDeletingId(id);
    setFeedback(null);
    try {
      await excluirSolicitacao(id);
      setSolicitacoes((prev) => prev.filter((s) => s.id !== id));
      setFeedback({ type: "success", message: `Solicitação #${id} excluída.` });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `Erro ao excluir solicitação #${id}: ${error.message}`,
      });
    } finally {
      setSolicDeletingId(null);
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

      <main className="site-main">
        {feedback && (
          <div
            className="page-container"
            style={{ paddingTop: "12px", paddingBottom: 0 }}
          >
            <FeedbackBanner
              feedback={feedback}
              onClose={() => setFeedback(null)}
            />
          </div>
        )}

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
              <ModulePage>
                <BeneficiariosPage
                  beneficiarios={beneficiarios}
                  formData={benefForm}
                  setFormData={setBenefForm}
                  editingId={editingBenefId}
                  handleSubmit={handleSubmitBeneficiario}
                  handleCancelEdit={() => {
                    setEditingBenefId(null);
                    setBenefForm(EMPTY_BENEFICIARIO);
                  }}
                  handleEdit={handleEditBeneficiario}
                  handleDelete={handleDeleteBeneficiario}
                  busca={benefBusca}
                  setBusca={setBenefBusca}
                  loading={loading}
                  submitting={benefSubmitting}
                  deletingId={benefDeletingId}
                />
              </ModulePage>
            }
          />

          <Route
            path="/instituicoes"
            element={
              <ModulePage>
                <InstituicoesPage
                  instituicoes={instituicoes}
                  formData={instForm}
                  setFormData={setInstForm}
                  editingId={editingInstId}
                  handleSubmit={handleSubmitInstituicao}
                  handleCancelEdit={() => {
                    setEditingInstId(null);
                    setInstForm(EMPTY_INSTITUICAO);
                  }}
                  handleEdit={handleEditInstituicao}
                  handleDelete={handleDeleteInstituicao}
                  busca={instBusca}
                  setBusca={setInstBusca}
                  loading={loading}
                  submitting={instSubmitting}
                  deletingId={instDeletingId}
                />
              </ModulePage>
            }
          />

          <Route
            path="/campanhas"
            element={
              <ModulePage>
                <CampanhasPage
                  doacoes={doacoes}
                  onIrParaDoacoes={() => navigate("/doacoes")}
                  campanhas={campanhas}
                  formData={campForm}
                  setFormData={setCampForm}
                  editingId={editingCampId}
                  handleSubmit={handleSubmitCampanha}
                  handleCancelEdit={() => {
                    setEditingCampId(null);
                    setCampForm(EMPTY_CAMPANHA);
                  }}
                  handleEdit={handleEditCampanha}
                  handleDelete={handleDeleteCampanha}
                  busca={campBusca}
                  setBusca={setCampBusca}
                  loading={loading}
                  submitting={campSubmitting}
                  deletingId={campDeletingId}
                />
              </ModulePage>
            }
          />

          <Route
            path="/solicitacoes"
            element={
              <ModulePage>
                <SolicitacoesPage
                  doacoes={doacoes}
                  solicitacoes={solicitacoes}
                  formData={solicForm}
                  setFormData={setSolicForm}
                  handleSubmit={handleSubmitSolicitacao}
                  handleStatusChange={handleStatusSolicitacao}
                  handleDelete={handleDeleteSolicitacao}
                  busca={solicBusca}
                  setBusca={setSolicBusca}
                  loading={loading}
                  submitting={solicSubmitting}
                  deletingId={solicDeletingId}
                />
              </ModulePage>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="page-container site-footer-inner">
          <span>
            <strong>Apoia+</strong> • Plataforma de assistência social e conexão
            de doações
          </span>
          <span className="footer-mode-badge">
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