package apoia_plus;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    public AuthController(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            TokenService tokenService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
    }

    public record RegistroRequest(
            @NotBlank(message = "Nome é obrigatório") String nome,
            @NotBlank(message = "E-mail é obrigatório") @Email(message = "E-mail inválido") String email,
            @NotBlank(message = "Senha é obrigatória") String senha) {
    }

    public record LoginRequest(
            @NotBlank(message = "E-mail é obrigatório") @Email(message = "E-mail inválido") String email,
            @NotBlank(message = "Senha é obrigatória") String senha) {
    }

    @PostMapping("/register")
    public ResponseEntity<?> registrar(@Valid @RequestBody RegistroRequest req) {
        if (usuarioRepository.existsByEmail(req.email())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("erro", "Já existe um usuário cadastrado com este e-mail"));
        }

        Usuario novoUsuario = new Usuario(
                req.nome().trim(),
                req.email().trim().toLowerCase(),
                passwordEncoder.encode(req.senha()),
                "OPERADOR");

        Usuario salvo = usuarioRepository.save(novoUsuario);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", salvo.getId(),
                "nome", salvo.getNome(),
                "email", salvo.getEmail(),
                "role", salvo.getRole()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        String emailNormalizado = req.email().trim().toLowerCase();

        var usuarioOpt = usuarioRepository.findByEmail(emailNormalizado);
        if (usuarioOpt.isEmpty() || !passwordEncoder.matches(req.senha(), usuarioOpt.get().getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("erro", "E-mail ou senha inválidos"));
        }

        Usuario usuario = usuarioOpt.get();
        String token = tokenService.gerarToken(usuario);

        return ResponseEntity.ok(Map.of(
                "token", token,
                "tipo", "Bearer",
                "nome", usuario.getNome(),
                "email", usuario.getEmail(),
                "role", usuario.getRole()));
    }
}