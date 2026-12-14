import { ServiceArtwork } from "./ServiceArtwork";

function mapCategoriaToArtType(categoria) {
  const normalizada = (categoria || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (normalizada.includes("alimento")) return "alimentos";
  if (normalizada.includes("roupa")) return "roupas";
  if (normalizada.includes("higien")) return "higiene";
  if (normalizada.includes("movel")) return "moveis";
  return "outros";
}

export function DoacaoCard({ doacao, onEdit, onDelete, isDeleting }) {
  const artType = mapCategoriaToArtType(doacao.categoria);

  return (
    <article className="doacao-card">
      <div className="doacao-card-top">
        <ServiceArtwork type={artType} size={56} />
        <div className="doacao-card-badges">
          <span className="badge-categoria">{doacao.categoria || "Outros"}</span>
          <span className="badge-qtd">{doacao.quantidade ?? 0} un.</span>
        </div>
      </div>

      <div className="doacao-card-body">
        <h4>{doacao.item}</h4>
        <p>
          <strong>Doador:</strong> {doacao.doador}
        </p>
        {doacao.descricao && <p className="doacao-desc">{doacao.descricao}</p>}
      </div>

      <div className="card-actions">
        {onEdit && (
          <button type="button" onClick={() => onEdit(doacao)}>
            Editar
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(doacao.id)}
            disabled={isDeleting}
          >
            {isDeleting ? "Excluindo..." : "Excluir"}
          </button>
        )}
      </div>
    </article>
  );
}