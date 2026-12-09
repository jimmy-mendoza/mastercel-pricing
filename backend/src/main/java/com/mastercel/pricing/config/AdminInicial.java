package com.mastercel.pricing.config;

import com.mastercel.pricing.entity.Usuario;
import com.mastercel.pricing.enums.Rol;
import com.mastercel.pricing.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminInicial implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.username:}")
    private String username;

    @Value("${app.admin.password}")
    private String password;

    @Override
    public void run(String... args) {
        if(username.isBlank() || password.isBlank()){
            return;
        }
        if (usuarioRepository.existsByUsername((username))) {
            return;
        }
        usuarioRepository.save(Usuario.builder()
                .username(username)
                .password(passwordEncoder.encode(password))
                .rol(Rol.ADMIN)
                .build());
    }
}
