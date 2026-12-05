export function DoacaoCard({ doacao, onEdit, onDelete, isDeleting }) {
  const disponivel = Number(doacao.quantidade) > 0 && doacao.status !== "ENTREGUE";

  return (
    <article className="doacao-card">
      <div>
        <div className="doacao-card-badges">
          <span className="badge-categoria">{doacao.categoria || "Outros"}</span>
          <span className={`badge-status ${disponivel ? "disponivel" : "indisponivel"}`}>
            {disponivel ? "Disponível" : "Indisponível"}
          </span>
        </div>

        <div className="doacao-card-header">
          <strong>{doacao.item}</strong>
          <span className="badge-qtd">{doacao.quantidade} un.</span>
        </div>

        <p className="doacao-card-doador">
          <strong>Doador:</strong> {doacao.doador}
        </p>

        {doacao.descricao && (
          <p className="doacao-card-desc">{doacao.descricao}</p>
        )}
      </div>

      <div className="doacao-card-footer">
        <small className="doacao-card-id">ID #{doacao.id}</small>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" onClick={() => onEdit(doacao)}>
            Editar
          </button>
          <button
            type="button"
            onClick={() => onDelete(doacao.id)}
            disabled={isDeleting}
          >
            {isDeleting ? "Excluindo..." : "Excluir"}
          </button>
        </div>
      </div>
    </article>
  );
}