import { useEffect, useState } from "react";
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
import { DoacaoForm } from "./components/DoacaoForm";
import { DoacaoCard } from "./components/DoacaoCard";
import { HomePage } from "./components/HomePage";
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

export default function App() {
  const [auth, setAuth] = useState(() => getAuthData());
  const [paginaAtiva, setPaginaAtiva] = useState("inicio");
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
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "inicio" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("inicio")}
          >
            Início
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "doacoes" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("doacoes")}
          >
            Doações ({doacoes.length})
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "beneficiarios" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("beneficiarios")}
          >
            Beneficiários
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "instituicoes" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("instituicoes")}
          >
            Instituições
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "campanhas" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("campanhas")}
          >
            Campanhas
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtiva === "solicitacoes" ? "active" : ""}`}
            onClick={() => setPaginaAtiva("solicitacoes")}
          >
            Solicitações
          </button>
        </nav>
      </header>

      <FeedbackBanner feedback={feedback} onClose={() => setFeedback(null)} />

      {paginaAtiva === "inicio" && (
        <HomePage
          doacoes={doacoes}
          totalDoacoes={doacoes.length}
          totalItens={totalItens}
          totalDoadores={totalDoadores}
          onIrParaDoacoes={() => setPaginaAtiva("doacoes")}
          onFiltrarCategoriaNaHome={(cat) => {
            setCategoriaFiltro(cat);
            setPaginaAtiva("doacoes");
          }}
        />
      )}

      {paginaAtiva === "beneficiarios" && <BeneficiariosPage />}

      {paginaAtiva === "instituicoes" && <InstituicoesPage />}

      {paginaAtiva === "campanhas" && (
        <CampanhasPage
          doacoes={doacoes}
          onIrParaDoacoes={() => setPaginaAtiva("doacoes")}
        />
      )}

      {paginaAtiva === "solicitacoes" && <SolicitacoesPage doacoes={doacoes} />}

      {paginaAtiva === "doacoes" && (
        <>
          <section style={{ marginBottom: "28px" }}>
            <DoacaoForm
              initialData={editingDoacao}
              onSubmit={handleSaveDoacao}
              onCancel={() => setEditingDoacao(null)}
              isSubmitting={submitting}
            />
          </section>

          <section>
            <div className="list-toolbar">
              <h2>
                Doações cadastradas ({doacoesFiltradas.length}
                {doacoesFiltradas.length !== doacoes.length
                  ? ` de ${doacoes.length}`
                  : ""}
                )
              </h2>

              <form onSubmit={handleBuscarPorId} style={{ display: "flex", gap: "8px" }}>
                <input
                  type="number"
                  min="1"
                  placeholder="Buscar por ID..."
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                />
                <button type="submit">Buscar</button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchId("");
                    setBuscaTexto("");
                    setCategoriaFiltro("Todas");
                    carregarDados();
                  }}
                >
                  Listar todas
                </button>
              </form>
            </div>

            <div className="filter-bar">
              <input
                type="search"
                className="filter-search-input"
                placeholder="Filtrar por item, doador ou descrição..."
                value={buscaTexto}
                onChange={(e) => setBuscaTexto(e.target.value)}
              />

              <div className="category-chips" role="group" aria-label="Filtrar por categoria">
                {["Todas", ...CATEGORIAS_DOACAO].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip-btn ${categoriaFiltro === cat ? "active" : ""}`}
                    onClick={() => setCategoriaFiltro(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <p>Carregando doações...</p>
            ) : doacoesFiltradas.length === 0 ? (
              <p>Nenhuma doação encontrada com os filtros atuais.</p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "16px",
                }}
              >
                {doacoesFiltradas.map((doacao) => (
                  <DoacaoCard
                    key={doacao.id}
                    doacao={doacao}
                    onEdit={(item) => {
                      setEditingDoacao(item);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    onDelete={handleDeleteDoacao}
                    isDeleting={deletingId === doacao.id}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}