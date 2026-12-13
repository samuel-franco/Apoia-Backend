package apoia_plus;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/doacoes")
@CrossOrigin(origins = "*")
public class DoacaoController {

    private final DoacaoRepository doacaoRepository;

    public DoacaoController(DoacaoRepository doacaoRepository) {
        this.doacaoRepository = doacaoRepository;
    }

    private String normalizarCategoria(String categoria) {
        if (categoria == null || categoria.isBlank()) {
            return "Outros";
        }
        return categoria.trim();
    }

    @PostMapping
    public ResponseEntity<Doacao> cadastrar(@Valid @RequestBody Doacao doacao) {
        doacao.setId(null);
        doacao.setCategoria(normalizarCategoria(doacao.getCategoria()));
        Doacao salva = doacaoRepository.save(doacao);
        return ResponseEntity.status(HttpStatus.CREATED).body(salva);
    }

    @GetMapping
    public List<Doacao> listar() {
        return doacaoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Doacao> buscar(@PathVariable Long id) {
        return doacaoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Doacao> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Doacao dados) {

        return doacaoRepository.findById(id)
                .map(doacao -> {
                    doacao.setItem(dados.getItem());
                    doacao.setCategoria(normalizarCategoria(dados.getCategoria()));
                    doacao.setDescricao(dados.getDescricao());
                    doacao.setDoador(dados.getDoador());
                    doacao.setQuantidade(dados.getQuantidade());
                    return ResponseEntity.ok(doacaoRepository.save(doacao));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        if (!doacaoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        doacaoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}