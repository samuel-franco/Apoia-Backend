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
@Table(name = "campanhas")
public class Campanha {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O título da campanha é obrigatório")
    @Size(max = 140)
    @Column(nullable = false, length = 140)
    private String titulo;

    @NotBlank(message = "A categoria é obrigatória")
    @Size(max = 60)
    @Column(nullable = false, length = 60)
    private String categoria;

    @NotNull(message = "A meta é obrigatória")
    @Min(value = 1, message = "A meta deve ser no mínimo 1")
    @Column(nullable = false)
    private Integer meta;

    @NotNull
    @Min(0)
    @Column(name = "arrecadado_extra", nullable = false)
    private Integer arrecadadoExtra = 0;

    @Size(max = 500)
    @Column(length = 500)
    private String descricao;

    public Campanha() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public Integer getMeta() {
        return meta;
    }

    public void setMeta(Integer meta) {
        this.meta = meta;
    }

    public Integer getArrecadadoExtra() {
        return arrecadadoExtra;
    }

    public void setArrecadadoExtra(Integer arrecadadoExtra) {
        this.arrecadadoExtra = arrecadadoExtra;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }
}