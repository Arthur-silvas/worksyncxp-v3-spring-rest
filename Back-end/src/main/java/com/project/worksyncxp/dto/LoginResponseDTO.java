package com.project.worksyncxp.dto;

public class LoginResponseDTO {

    //O que deve ser persistido ao programa
    private Integer id;
    private String cargo;

    public LoginResponseDTO(Integer id, String cargo) {
        this.id = id;
        this.cargo = cargo;
    }

    public Integer getId() { return id; }
    public String getCargo() { return cargo;  }
}
