export function DoacaoCard({ doacao, onEdit, onDelete, isDeleting }) {
  return (
    <article
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
          <strong>{doacao.item}</strong>
          <span>Qtd: {doacao.quantidade}</span>
        </div>
        <p style={{ margin: "6px 0 0", fontSize: "0.9rem" }}>
          <strong>Doador:</strong> {doacao.doador}
        </p>
        {doacao.descricao && (
          <p style={{ margin: "8px 0 0", fontSize: "0.9rem" }}>{doacao.descricao}</p>
        )}
      </div>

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
    </article>
  );
}