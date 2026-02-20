package com.project.worksyncxp.service;

import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.model.Relatorio;
import com.project.worksyncxp.repository.FuncionarioRepository;
import com.project.worksyncxp.repository.RelatorioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RelatorioService {


    @Autowired
    private RelatorioRepository relatorioRepository;

    @Autowired
    private FuncionarioRepository funcionarioRepository;


    //GETTERS


    public List<Relatorio> listarTodos(){
        return relatorioRepository.findAll();
    }


    public Relatorio buscarPorId(Integer id){
        return relatorioRepository.findById(id).orElseThrow(() -> new RuntimeException("Relatório não encontrado"));
    }


    //POST


    public Relatorio salvarRelatorio(Relatorio relatorio, Integer funcionarioId) {

        // busca o objeto Funcionario completo pelo ID
        Funcionario funcionario = funcionarioRepository.findById(funcionarioId)
                .orElseThrow(() -> new RuntimeException("Funcionário não encontrado"));

        relatorio.setFuncionario(funcionario);
        relatorio.setDataGeracao(LocalDateTime.now());

        return relatorioRepository.save(relatorio);
    }


    public List<Relatorio> listarPorFuncionario(Integer funcionarioId) {
        return relatorioRepository.findByFuncionarioId(funcionarioId);
    }


}
