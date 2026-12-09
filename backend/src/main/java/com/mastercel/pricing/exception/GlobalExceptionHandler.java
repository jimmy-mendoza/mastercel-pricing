package com.mastercel.pricing.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;import java.time.LocalDateTime;import java.util.stream.Collectors;


@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ErrorResponse> manejarNoEncontrado(NotFoundException ex) {
        return  construir(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(ConflictException.class)
    public ResponseEntity<ErrorResponse> manejarConflicto(ConflictException ex) {
        return construir(HttpStatus.CONFLICT, ex.getMessage());
    }

    // controla los errores de coflicto como los campos vacíos
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> manejarValidacion(MethodArgumentNotValidException ex) {
        String mensaje = ex.getBindingResult().getFieldErrors().stream() // obtiene el resultado de validación luego obtiene los errores
                .map(error -> error.getDefaultMessage()) // y los convierte en mensajes
                .collect(Collectors.joining(", ")); //y los separa con " , "
        return construir(HttpStatus.BAD_REQUEST, mensaje);
    }

    @ExceptionHandler
    public ResponseEntity<ErrorResponse> manejarPeticionInvalida(BadRequestException ex) {
        return construir(HttpStatus.BAD_REQUEST, ex.getMessage());
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<ErrorResponse> manejarNoAutorizado(UnauthorizedException ex){
        return construir(HttpStatus.UNAUTHORIZED, ex.getMessage());
    }

    private ResponseEntity<ErrorResponse> construir(HttpStatus status, String mensaje) {
        ErrorResponse body = new ErrorResponse(status.value(),mensaje, LocalDateTime.now());
        return ResponseEntity.status(status).body(body);
    }

}
