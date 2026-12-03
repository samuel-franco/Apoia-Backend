package apoia_plus;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class StatusController {

    @GetMapping("/api/status")
    public String verificarStatus() {
        return "Apoia+ está funcionando!";
    }
}