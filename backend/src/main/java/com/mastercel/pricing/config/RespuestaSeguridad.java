package com.mastercel.pricing.config;


import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;


final class RespuestaSeguridad {
    private RespuestaSeguridad(){
    }

    static void escribir (HttpServletResponse response, int status, String mensaje) throws IOException {
        response.setStatus(status);
        response.setContentType("aplication/json");
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        String json = "{\"status\":" + status
                + ",\"mensaje\":\"" + mensaje
                + "\",\"fecha\":\"" + LocalDateTime.now() + "\"}";
        response.getWriter().write(json);
    }
}
