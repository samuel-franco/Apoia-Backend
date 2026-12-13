import { PageHeader } from "./PageHeader";
import { DoacaoForm } from "./DoacaoForm";
import { DoacaoCard } from "./DoacaoCard";
import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

export function DoacoesPage({
  doacoes,
  doacoesFiltradas,
  editingDoacao,
  setEditingDoacao,
  handleSaveDoacao,
  submitting,
  searchId,
  setSearchId,
  handleBuscarPorId,
  buscaTexto,
  setBuscaTexto,
  categoriaFiltro,
  setCategoriaFiltro,
  carregarDados,
  loading,
  handleDeleteDoacao,
  deletingId,
}) {
  return (
    <div className="full-page">
      <PageHeader
        breadcrumbLabel="Doações"
        badge="Gestão de Recursos"
        title="Doações"
        subtitle="Cadastre novos itens, acompanhe a disponibilidade e gerencie as doações registradas na plataforma."
      />

      <div className="page-container">
        <section style={{ marginBottom: "32px" }}>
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

            <form
              onSubmit={handleBuscarPorId}
              style={{ display: "flex", gap: "8px" }}
            >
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

            <div
              className="category-chips"
              role="group"
              aria-label="Filtrar por categoria"
            >
              {["Todas", ...CATEGORIAS_DOACAO].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip-btn ${
                    categoriaFiltro === cat ? "active" : ""
                  }`}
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
      </div>
    </div>
  );
}