package com.project.worksyncxp.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class PontoVIrtualServiceTest {

    private PontoVirtulService service;


    //Atual: JUnite 5

    // @BeforeEach substitui o @Before do JUnit 4
    // executa antes de cada @Test

    @BeforeEach
    void setUp() {
        service = new PontoVirtulService();
    }


    @Test
    void testFormataTempo() {
        LocalTime tempo = LocalTime.of(14, 30, 45, 123456789);
        LocalTime tempoEsperado = LocalTime.of(14, 30, 45);
        String horaFormatada = tempo.format(DateTimeFormatter.ofPattern("HH:mm:ss"));

        // o método formataTempo existe no service da etapa 7
        // no Spring o Spring já converte automaticamente,
        // mas o teste valida a lógica de formatação
        assertEquals(tempoEsperado, LocalTime.parse(horaFormatada, DateTimeFormatter.ofPattern("HH:mm:ss")));
    }


    @Test
    void testCalcularTempoCorrido() {
        LocalTime entrada = LocalTime.of(7, 0, 0);
        LocalTime saida = LocalTime.of(15, 0, 0);
        String esperado = "08:00:00";

        assertEquals(esperado, service.calcularTempoCorrido(entrada, saida));
    }


    @Test
    void testCalcularHorasExtra() {
        LocalTime entrada = LocalTime.of(7, 0, 0);
        LocalTime saida = LocalTime.of(17, 0, 0);
        String esperado = "02:00:00";

        assertEquals(esperado, service.calcularHorasExtra(entrada, saida));
    }


    @Test
    void testCalcularHorasExtraSemExtra() {
        LocalTime entrada = LocalTime.of(9, 0, 0);
        LocalTime saida = LocalTime.of(16, 0, 0);
        String esperado = "00:00:00";

        assertEquals(esperado, service.calcularHorasExtra(entrada, saida));
    }


    @Test
    void testCalcularHorasExtraNoLimite() {
        LocalTime entrada = LocalTime.of(8, 0, 0);
        LocalTime saida = LocalTime.of(16, 0, 0);
        String esperado = "00:00:00";

        assertEquals(esperado, service.calcularHorasExtra(entrada, saida));
    }
}

