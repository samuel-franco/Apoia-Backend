package apoia_plus;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/solicitacoes")
@CrossOrigin(origins = "*")
public class SolicitacaoController {

    private final SolicitacaoRepository repository;

    public SolicitacaoController(SolicitacaoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Solicitacao> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Solicitacao> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Solicitacao> cadastrar(@Valid @RequestBody Solicitacao body) {
        body.setId(null);
        if (body.getStatus() == null || body.getStatus().isBlank()) {
            body.setStatus("Pendente");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Solicitacao> atualizar(@PathVariable Long id, @Valid @RequestBody Solicitacao dados) {
        return repository.findById(id)
                .map(existente -> {
                    existente.setDoacaoId(dados.getDoacaoId());
                    existente.setItemNome(dados.getItemNome());
                    existente.setCategoria(dados.getCategoria());
                    existente.setSolicitante(dados.getSolicitante());
                    existente.setQuantidadeSolicitada(dados.getQuantidadeSolicitada());
                    existente.setObservacao(dados.getObservacao());
                    if (dados.getStatus() != null && !dados.getStatus().isBlank()) {
                        existente.setStatus(dados.getStatus());
                    }
                    if (dados.getCriadaEm() != null) {
                        existente.setCriadaEm(dados.getCriadaEm());
                    }
                    return ResponseEntity.ok(repository.save(existente));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}