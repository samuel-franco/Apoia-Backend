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
@Table(name = "solicitacoes")
public class Solicitacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "A doação é obrigatória")
    @Column(name = "doacao_id", nullable = false)
    private Long doacaoId;

    @NotBlank(message = "O nome do item é obrigatório")
    @Size(max = 120)
    @Column(name = "item_nome", nullable = false, length = 120)
    private String itemNome;

    @Size(max = 60)
    @Column(length = 60)
    private String categoria;

    @NotBlank(message = "O solicitante é obrigatório")
    @Size(max = 120)
    @Column(nullable = false, length = 120)
    private String solicitante;

    @NotNull(message = "A quantidade solicitada é obrigatória")
    @Min(value = 1, message = "A quantidade deve ser no mínimo 1")
    @Column(name = "quantidade_solicitada", nullable = false)
    private Integer quantidadeSolicitada;

    @Size(max = 500)
    @Column(length = 500)
    private String observacao;

    @Size(max = 30)
    @Column(nullable = false, length = 30)
    private String status = "Pendente";

    @Size(max = 30)
    @Column(name = "criada_em", length = 30)
    private String criadaEm;

    public Solicitacao() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getDoacaoId() {
        return doacaoId;
    }

    public void setDoacaoId(Long doacaoId) {
        this.doacaoId = doacaoId;
    }

    public String getItemNome() {
        return itemNome;
    }

    public void setItemNome(String itemNome) {
        this.itemNome = itemNome;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getSolicitante() {
        return solicitante;
    }

    public void setSolicitante(String solicitante) {
        this.solicitante = solicitante;
    }

    public Integer getQuantidadeSolicitada() {
        return quantidadeSolicitada;
    }

    public void setQuantidadeSolicitada(Integer quantidadeSolicitada) {
        this.quantidadeSolicitada = quantidadeSolicitada;
    }

    public String getObservacao() {
        return observacao;
    }

    public void setObservacao(String observacao) {
        this.observacao = observacao;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getCriadaEm() {
        return criadaEm;
    }

    public void setCriadaEm(String criadaEm) {
        this.criadaEm = criadaEm;
    }
}