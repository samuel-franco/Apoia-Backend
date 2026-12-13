package apoia_plus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "instituicoes")
public class Instituicao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O nome da instituição é obrigatório")
    @Size(max = 120)
    @Column(nullable = false, length = 120)
    private String nome;

    @NotBlank(message = "A área de atuação é obrigatória")
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String atuacao;

    @NotBlank(message = "O endereço é obrigatório")
    @Size(max = 200)
    @Column(nullable = false, length = 200)
    private String endereco;

    @NotBlank(message = "Os itens prioritários são obrigatórios")
    @Size(max = 500)
    @Column(name = "itens_prioritarios", nullable = false, length = 500)
    private String itensPrioritarios;

    public Instituicao() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getAtuacao() {
        return atuacao;
    }

    public void setAtuacao(String atuacao) {
        this.atuacao = atuacao;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public String getItensPrioritarios() {
        return itensPrioritarios;
    }

    public void setItensPrioritarios(String itensPrioritarios) {
        this.itensPrioritarios = itensPrioritarios;
    }
}