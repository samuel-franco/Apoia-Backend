import { useEffect, useState } from "react";
import {
  atualizarDoacao,
  buscarDoacaoPorId,
  cadastrarDoacao,
  excluirDoacao,
  listarDoacoes,
  verificarStatusApi,
} from "./services/doacoesService";
import { FeedbackBanner } from "./components/FeedbackBanner";
import { DoacaoForm } from "./components/DoacaoForm";
import { DoacaoCard } from "./components/DoacaoCard";
import { HomePage } from "./components/HomePage";

export default function App() {
  const [paginaAtiva, setPaginaAtiva] = useState("inicio");
  const [doacoes, setDoacoes] = useState([]);
  const [apiStatus, setApiStatus] = useState("Verificando API...");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingDoacao, setEditingDoacao] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [feedback, setFeedback] = useState(null);

  async function carregarDados() {
    setLoading(true);
    try {
      const [statusMsg, lista] = await Promise.all([
        verificarStatusApi(),
        listarDoacoes(),
      ]);
      setApiStatus(statusMsg);
      setDoacoes(Array.isArray(lista) ? lista : []);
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

  async function handleSaveDoacao(payload) {
    setSubmitting(true);
    setFeedback(null);
    try {
      if (editingDoacao) {
        const atualizada = await atualizarDoacao(editingDoacao.id, payload);
        setDoacoes((prev) =>
          prev.map((item) => (item.id === atualizada.id ? atualizada : item))
        );
        setEditingDoacao(null);
        setFeedback({
          type: "success",
          message: `Doação #${atualizada.id} atualizada com sucesso.`,
        });
      } else {
        const criada = await cadastrarDoacao(payload);
        setDoacoes((prev) => [...prev, criada]);
        setFeedback({
          type: "success",
          message: `Doação "${criada.item}" cadastrada com sucesso.`,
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
      setDoacoes(encontrada ? [encontrada] : []);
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
      .map((item) =>
        (item.doador || item.doadorInstituicao || item.instituicao || "")
          .trim()
          .toLowerCase()
      )
      .filter(Boolean)
  ).size;

  return (
    <main style={{ maxWidth: "960px", margin: "0 auto", padding: "24px" }}>
      <header style={{ marginBottom: "20px" }}>
        <h1>Apoia+</h1>
        <p>Plataforma de assistência social e conexão de doações.</p>
        <small>
          <strong>Status da API:</strong> {apiStatus}
        </small>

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
        </nav>
      </header>

      <FeedbackBanner feedback={feedback} onClose={() => setFeedback(null)} />

      {paginaAtiva === "inicio" ? (
        <HomePage
          totalDoacoes={doacoes.length}
          totalItens={totalItens}
          totalDoadores={totalDoadores}
          onIrParaDoacoes={() => setPaginaAtiva("doacoes")}
        />
      ) : (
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
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <h2>Doações cadastradas ({doacoes.length})</h2>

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
                    carregarDados();
                  }}
                >
                  Listar todas
                </button>
              </form>
            </div>

            {loading ? (
              <p>Carregando doações...</p>
            ) : doacoes.length === 0 ? (
              <p>Nenhuma doação encontrada no momento.</p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "16px",
                }}
              >
                {doacoes.map((doacao) => (
                  <DoacaoCard
                    key={doacao.id}
                    doacao={doacao}
                    onEdit={setEditingDoacao}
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