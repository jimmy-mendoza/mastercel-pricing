package com.mastercel.pricing.dto;

import com.mastercel.pricing.enums.Rol;

public record LoginResponse(
        String token,
        String tipo,
        Long expiraEnMinutos,
        String username,
        Rol rol
) {
}
