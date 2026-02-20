package com.project.worksyncxp.dto;

public class RelatorioRequestDTO {
    private Integer funcionarioId;
    private String assunto;
    private String ocorrencia;

    // getters e setters
    public Integer getFuncionarioId() { return funcionarioId; }
    public void setFuncionarioId(Integer funcionarioId) { this.funcionarioId = funcionarioId; }
    public String getAssunto() { return assunto; }
    public void setAssunto(String assunto) { this.assunto = assunto; }
    public String getOcorrencia() { return ocorrencia; }
    public void setOcorrencia(String ocorrencia) { this.ocorrencia = ocorrencia; }
}