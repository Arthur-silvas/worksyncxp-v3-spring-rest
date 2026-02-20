package com.project.worksyncxp.service;

import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.model.PontoVirtual;
import com.project.worksyncxp.repository.FuncionarioRepository;
import com.project.worksyncxp.repository.PontoVirtualRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalTime;
import java.util.List;

@Service
public class PontoVirtulService {


    @Autowired
    private PontoVirtualRepository pontoVirtualRepository;

    @Autowired
    private FuncionarioRepository funcionarioRepository;


    //GETTERS


    public List<PontoVirtual> listarTodos() {
        return pontoVirtualRepository.findAll();
    }


    public PontoVirtual buscarPorId(Integer id) {
        return pontoVirtualRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ponto não encontrado"));
    }


    //POST


    public PontoVirtual salvarPontoVirtual(PontoVirtual pontoVirtual, Integer funcionarioId) {
        Funcionario funcionario = funcionarioRepository.findById(funcionarioId)
                .orElseThrow(() -> new RuntimeException("Funcionário não encontrado"));
        pontoVirtual.setFuncionario(funcionario);
        return pontoVirtualRepository.save(pontoVirtual);
    }


    public List<PontoVirtual> listarPorFuncionario(Integer funcionarioId) {
        return pontoVirtualRepository.findByFuncionarioId(funcionarioId);
    }




    //=======================================================
    // APLICAÇÃO DA REGRA DE NEGÓCIOS, LEAN CODE (ETAPA 07) |
    //=======================================================

    public String calcularTempoCorrido(LocalTime entrada, LocalTime saida) {
        return formatarDuracao(Duration.between(entrada, saida));
    }

    public String calcularHorasExtra(LocalTime entrada, LocalTime saida) {
        Duration duracaoTotal = Duration.between(entrada, saida);
        Duration extra = duracaoTotal.minus(Duration.ofHours(8));
        return (extra.isNegative() || extra.isZero()) ? "00:00:00" : formatarDuracao(extra);
    }

    private String formatarDuracao(Duration d) {
        return String.format("%02d:%02d:%02d", d.toHours(), d.toMinutesPart(), d.toSecondsPart());
    }
}
