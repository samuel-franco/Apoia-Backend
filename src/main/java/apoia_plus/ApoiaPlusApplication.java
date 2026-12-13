package apoia_plus;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ApoiaPlusApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApoiaPlusApplication.class, args);
	}

	@Bean
	CommandLineRunner inicializarAdmin(
			UsuarioRepository usuarioRepository,
			PasswordEncoder passwordEncoder) {
		return args -> {
			String emailAdmin = "admin@apoiaplus.com";

			usuarioRepository.findByEmail(emailAdmin).ifPresentOrElse(
					usuario -> {
						if (!"ADMIN".equalsIgnoreCase(usuario.getRole())) {
							usuario.setRole("ADMIN");
							usuarioRepository.save(usuario);
						}
					},
					() -> {
						Usuario admin = new Usuario(
								"Samuel Admin",
								emailAdmin,
								passwordEncoder.encode("123"),
								"ADMIN");
						usuarioRepository.save(admin);
					});
		};
	}

}