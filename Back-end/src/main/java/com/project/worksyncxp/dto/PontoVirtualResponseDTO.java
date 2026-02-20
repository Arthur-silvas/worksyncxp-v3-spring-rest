package com.project.worksyncxp.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PontoVirtualResponseDTO {

    /**
     * OBS: tempo corrido não persiste no banco de dados, somente para ser exibido no Front-end
     */

    private Integer id;
    private String dataRegistro;
    private String horaEntrada;
    private String horaSaida;
    private String tempoCorrido; //Apenas no Front-end
    private String horasExtra;

    //Lombok está gerando todos métodos (GETTERS, SETTERS E CONSTRUTOR)
}