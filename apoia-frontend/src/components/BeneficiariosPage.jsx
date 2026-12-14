import { useState } from "react";
import { PageHeader } from "./PageHeader";
import { ServiceArtwork } from "./ServiceArtwork";

const EMPTY_FORM = {
  nome: "",
  contato: "",
  regiao: "",
  necessidades: "",
};

export function BeneficiariosPage({
  beneficiarios,
  beneficiariosFiltrados,
  formData,
  setFormData,
  editingId,
  handleSubmit,
  handleCancelEdit,
  handleEdit,
  handleDelete,
  busca,
  setBusca,
  loading = false,
  submitting = false,
  deletingId = null,
}) {
  const [localForm, setLocalForm] = useState(EMPTY_FORM);
  const [localBusca, setLocalBusca] = useState("");

  const currentForm = formData ?? localForm;
  const updateForm = setFormData ?? setLocalForm;
  const currentBusca = busca ?? localBusca;
  const updateBusca = setBusca ?? setLocalBusca;

  const listaBase = Array.isArray(beneficiarios) ? beneficiarios : [];
  const listaExibida = Array.isArray(beneficiariosFiltrados)
    ? beneficiariosFiltrados
    : listaBase.filter((item) => {
        const termo = currentBusca.trim().toLowerCase();
        if (!termo) return true;
        return [item.nome, item.contato, item.regiao, item.necessidades]
          .filter(Boolean)
          .some((campo) => String(campo).toLowerCase().includes(termo));
      });

  const onFormSubmit = (e) => {
    if (typeof handleSubmit === "function") {
      handleSubmit(e);
    } else {
      e.preventDefault();
    }
  };

  return (
    <div className="full-page">
      <PageHeader
        breadcrumbLabel="Beneficiários"
        badge="Cadastro Social"
        title="Beneficiários"
        subtitle="Cadastre e acompanhe famílias e pessoas atendidas pelos programas de assistência social."
        actions={<ServiceArtwork type="beneficiarios" size={76} />}
      />

      <div className="page-container">
        <section>
          <h2>
            {editingId ? "Editar Beneficiário" : "Cadastro de Beneficiários"}
          </h2>
          <p>
            Registre famílias ou pessoas atendidas, região de moradia e
            necessidades prioritárias.
          </p>

          <form onSubmit={onFormSubmit}>
            <label>
              Nome / Família *
              <input
                type="text"
                required
                placeholder="Ex.: Família Oliveira ou João Carlos"
                value={currentForm.nome || ""}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    nome: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              Contato (Telefone / WhatsApp)
              <input
                type="text"
                placeholder="Ex.: (98) 99999-0000"
                value={currentForm.contato || ""}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    contato: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              Região / Bairro *
              <input
                type="text"
                required
                placeholder="Ex.: Centro, Cohab, Vila Nova"
                value={currentForm.regiao || ""}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    regiao: e.target.value,
                  }))
                }
              />
            </label>

            <label>
              Principais Necessidades *
              <input
                type="text"
                required
                placeholder="Ex.: Cesta básica, roupas infantis, higiene"
                value={currentForm.necessidades || ""}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...(prev ?? EMPTY_FORM),
                    necessidades: e.target.value,
                  }))
                }
              />
            </label>

            <div className="form-actions">
              <button type="submit" disabled={submitting}>
                {submitting
                  ? "Salvando..."
                  : editingId
                    ? "Atualizar beneficiário"
                    : "Cadastrar beneficiário"}
              </button>

              {editingId && typeof handleCancelEdit === "function" && (
                <button type="button" onClick={handleCancelEdit}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="list-toolbar">
            <h2>
              Beneficiários cadastrados ({listaExibida.length}
              {listaExibida.length !== listaBase.length
                ? ` de ${listaBase.length}`
                : ""}
              )
            </h2>

            <input
              type="search"
              placeholder="Buscar por nome, região ou necessidade..."
              value={currentBusca}
              onChange={(e) => updateBusca(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Carregando beneficiários...</p>
          ) : listaExibida.length === 0 ? (
            <p>Nenhum beneficiário encontrado.</p>
          ) : (
            <div className="cards-grid">
              {listaExibida.map((item, idx) => (
                <article key={item.id ?? idx} className="entity-card">
                  <div className="entity-card-top">
                    <ServiceArtwork type="beneficiarios" size={54} />
                    <span className="badge-regiao">{item.regiao}</span>
                  </div>

                  <div className="entity-card-body">
                    <h4>{item.nome}</h4>
                    {item.contato && (
                      <p>
                        <strong>Contato:</strong> {item.contato}
                      </p>
                    )}
                    <p>
                      <strong>Necessidades:</strong> {item.necessidades}
                    </p>
                  </div>

                  <div className="card-actions">
                    {typeof handleEdit === "function" && (
                      <button type="button" onClick={() => handleEdit(item)}>
                        Editar
                      </button>
                    )}
                    {typeof handleDelete === "function" && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                      >
                        {deletingId === item.id ? "Excluindo..." : "Excluir"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}