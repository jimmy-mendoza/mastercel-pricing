package com.mastercel.pricing.entity;

import com.mastercel.pricing.enums.Rol;
import jakarta.persistence.*;
import lombok.*;

@Getter @Setter
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false,unique = true,length = 100)
    private String password;

    @Enumerated(EnumType.STRING)
    private Rol rol;

    @Builder.Default
    private Boolean estado = true;
}
