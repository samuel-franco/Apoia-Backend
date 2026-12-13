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
@RequestMapping("/api/campanhas")
@CrossOrigin(origins = "*")
public class CampanhaController {

    private final CampanhaRepository repository;

    public CampanhaController(CampanhaRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Campanha> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Campanha> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Campanha> cadastrar(@Valid @RequestBody Campanha body) {
        body.setId(null);
        if (body.getArrecadadoExtra() == null) {
            body.setArrecadadoExtra(0);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Campanha> atualizar(@PathVariable Long id, @Valid @RequestBody Campanha dados) {
        return repository.findById(id)
                .map(existente -> {
                    existente.setTitulo(dados.getTitulo());
                    existente.setCategoria(dados.getCategoria());
                    existente.setMeta(dados.getMeta());
                    existente.setArrecadadoExtra(dados.getArrecadadoExtra() != null ? dados.getArrecadadoExtra() : 0);
                    existente.setDescricao(dados.getDescricao());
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