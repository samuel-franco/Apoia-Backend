package apoia_plus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "doacoes")
public class Doacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O nome do item é obrigatório")
    @Size(max = 120, message = "O nome do item deve ter no máximo 120 caracteres")
    @Column(nullable = false, length = 120)
    private String item;

    @Size(max = 60, message = "A categoria deve ter no máximo 60 caracteres")
    @Column(nullable = false, length = 60)
    private String categoria;

    @Size(max = 500, message = "A descrição deve ter no máximo 500 caracteres")
    @Column(length = 500)
    private String descricao;

    @NotBlank(message = "O nome do doador ou instituição é obrigatório")
    @Size(max = 120, message = "O nome do doador deve ter no máximo 120 caracteres")
    @Column(nullable = false, length = 120)
    private String doador;

    @NotNull(message = "A quantidade é obrigatória")
    @Min(value = 1, message = "A quantidade deve ser no mínimo 1")
    @Column(nullable = false)
    private Integer quantidade;

    public Doacao() {
    }

    public Doacao(Long id, String item, String categoria, String descricao,
                  String doador, Integer quantidade) {
        this.id = id;
        this.item = item;
        this.categoria = categoria;
        this.descricao = descricao;
        this.doador = doador;
        this.quantidade = quantidade;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public String getDoador() {
        return doador;
    }

    public void setDoador(String doador) {
        this.doador = doador;
    }

    public Integer getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(Integer quantidade) {
        this.quantidade = quantidade;
    }
}