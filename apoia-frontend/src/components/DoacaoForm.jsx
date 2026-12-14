import { useEffect, useState } from "react";
import { CATEGORIAS_DOACAO } from "../utils/doacaoMeta";

const INITIAL_FORM = {
  item: "",
  categoria: "Alimentos",
  descricao: "",
  doador: "",
  quantidade: 1,
};

export function DoacaoForm({ initialData, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    if (initialData) {
      setForm({
        item: initialData.item ?? "",
        categoria: initialData.categoria ?? "Alimentos",
        descricao: initialData.descricao ?? "",
        doador: initialData.doador ?? "",
        quantidade: initialData.quantidade ?? 1,
      });
    } else {
      setForm(INITIAL_FORM);
    }
  }, [initialData]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "quantidade" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onSubmit(
      {
        item: form.item.trim(),
        descricao: form.descricao.trim(),
        doador: form.doador.trim(),
        quantidade: Number(form.quantidade),
      },
      { categoria: form.categoria }
    );
    if (ok && !initialData) {
      setForm(INITIAL_FORM);
    }
  }

  return (
    <>
      <h2>
        {initialData ? `Editar Doação #${initialData.id}` : "Nova Doação"}
      </h2>
      <p>
        Preencha os dados do item solidário para disponibilizar no catálogo.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Item *
          <input
            type="text"
            name="item"
            required
            placeholder="Ex.: Cesta básica, agasalho, kit higiene"
            value={form.item}
            onChange={handleChange}
          />
        </label>

        <label>
          Categoria *
          <select
            name="categoria"
            value={form.categoria}
            onChange={handleChange}
          >
            {CATEGORIAS_DOACAO.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label>
          Doador / Instituição *
          <input
            type="text"
            name="doador"
            required
            placeholder="Nome do doador ou instituição"
            value={form.doador}
            onChange={handleChange}
          />
        </label>

        <label>
          Quantidade *
          <input
            type="number"
            name="quantidade"
            min="1"
            required
            value={form.quantidade}
            onChange={handleChange}
          />
        </label>

        <label className="full-width">
          Descrição
          <textarea
            name="descricao"
            rows="3"
            placeholder="Detalhes do item, validade, tamanho ou observações"
            value={form.descricao}
            onChange={handleChange}
          />
        </label>

        <div className="form-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Salvando..."
              : initialData
                ? "Salvar alterações"
                : "Cadastrar doação"}
          </button>

          {initialData && (
            <button type="button" onClick={onCancel} disabled={isSubmitting}>
              Cancelar edição
            </button>
          )}
        </div>
      </form>
    </>
  );
}