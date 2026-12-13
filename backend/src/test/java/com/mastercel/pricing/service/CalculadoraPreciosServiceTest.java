package com.mastercel.pricing.service;

import com.mastercel.pricing.dto.PreciosCalculados;
import com.mastercel.pricing.entity.ConfiguracionPrecios;
import com.mastercel.pricing.enums.TipoConsulta;
import com.mastercel.pricing.exception.NotFoundException;
import com.mastercel.pricing.repository.ConfiguracionPreciosRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CalculadoraPreciosServiceTest {

    @Mock
    private ConfiguracionPreciosRepository configuracionRepository;

    @InjectMocks
    private CalculadoraPreciosService calculadora;

    private ConfiguracionPrecios tramo(String clienteGarantia, String clienteSinGarantia,
                                       String mayoristaGarantia, String mayoristaSinGarantia) {
        return ConfiguracionPrecios.builder()
                .porcentajeClienteGarantia(new BigDecimal(clienteGarantia))
                .porcentajeClienteSinGarantia(new BigDecimal(clienteSinGarantia))
                .porcentajeMayoristaGarantia(new BigDecimal(mayoristaGarantia))
                .porcentajeMayoristaSinGarantia(new BigDecimal(mayoristaSinGarantia))
                .build();
    }

    @Test
    void calculaLosCuatroPreciosRedondeadosAMultiplosDe25() {
        BigDecimal costo = new BigDecimal("130");
        when(configuracionRepository.buscarTramo(TipoConsulta.PANTALLA, costo))
                .thenReturn(Optional.of(tramo("200", "150", "150", "90")));

        PreciosCalculados precios = calculadora.calcular(TipoConsulta.PANTALLA, costo);

        assertThat(precios.clienteGarantia()).isEqualByComparingTo("400");
        assertThat(precios.clienteSinGarantia()).isEqualByComparingTo("325");
        assertThat(precios.mayoristaGarantia()).isEqualByComparingTo("325");
        assertThat(precios.mayoristaSinGarantia()).isEqualByComparingTo("250");
    }

    @Test
    void redondeaCorrectamenteUnaPantallaDeGamaAlta() {
        BigDecimal costo = new BigDecimal("2969");
        when(configuracionRepository.buscarTramo(TipoConsulta.PANTALLA, costo))
                .thenReturn(Optional.of(tramo("41.50", "25", "25", "18")));

        PreciosCalculados precios = calculadora.calcular(TipoConsulta.PANTALLA, costo);

        assertThat(precios.clienteGarantia()).isEqualByComparingTo("4200");
        assertThat(precios.clienteSinGarantia()).isEqualByComparingTo("3700");
        assertThat(precios.mayoristaGarantia()).isEqualByComparingTo("3700");
        assertThat(precios.mayoristaSinGarantia()).isEqualByComparingTo("3500");
    }

    @Test
    void enElPuntoMedioDelMultiploRedondeaHaciaArriba() {
        BigDecimal costo = new BigDecimal("100");
        when(configuracionRepository.buscarTramo(TipoConsulta.PANTALLA, costo))
                .thenReturn(Optional.of(tramo("12.50", "12", "13", "0")));

        PreciosCalculados precios = calculadora.calcular(TipoConsulta.PANTALLA, costo);

        assertThat(precios.clienteGarantia()).isEqualByComparingTo("125");
        assertThat(precios.clienteSinGarantia()).isEqualByComparingTo("100");
        assertThat(precios.mayoristaGarantia()).isEqualByComparingTo("125");
        assertThat(precios.mayoristaSinGarantia()).isEqualByComparingTo("100");
    }

    @Test
    void sinTramoConfiguradoLanzaNotFound() {
        BigDecimal costo = new BigDecimal("500");
        when(configuracionRepository.buscarTramo(TipoConsulta.REPUESTO, costo))
                .thenReturn(Optional.empty());

        assertThatThrownBy(() -> calculadora.calcular(TipoConsulta.REPUESTO, costo))
                .isInstanceOf(NotFoundException.class)
                .hasMessageContaining("REPUESTO");
    }
}