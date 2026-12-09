package com.mastercel.pricing.service;

import com.mastercel.pricing.dto.LoginRequest;
import com.mastercel.pricing.dto.LoginResponse;
import com.mastercel.pricing.entity.Usuario;
import com.mastercel.pricing.exception.UnauthorizedException;
import com.mastercel.pricing.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder; // verficador de passwords
    private final JwtEncoder jwtEncoder; // creador de tokens

    @Value("${app.jwt.expiration-minutes}") //extrae los minutos de aplication-local-properties
    private Long expirationMinutos;

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request){
        Usuario usuario = usuarioRepository.findByUsername(request.username().trim())
                .filter(u -> Boolean.TRUE.equals(u.getEstado()))
                .filter(u -> passwordEncoder.matches(request.password(),u.getPassword()))
                .orElseThrow(() -> new UnauthorizedException("Usuario o contraseña incorrectos"));

        Instant ahora = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(usuario.getUsername())
                .issuedAt(ahora)
                .expiresAt(ahora.plus(expirationMinutos, ChronoUnit.MINUTES))
                .claim("rol", usuario.getRol().name())
                .build();

        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();

        return new LoginResponse(token, "Bearer" , expirationMinutos, usuario.getUsername(), usuario.getRol());
    }
}

