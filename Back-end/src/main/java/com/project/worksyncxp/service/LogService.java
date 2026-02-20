package com.project.worksyncxp.service;

import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.model.Log;
import com.project.worksyncxp.repository.FuncionarioRepository;
import com.project.worksyncxp.repository.LogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LogService {


    @Autowired
    private LogRepository logRepository;

    @Autowired
    private FuncionarioRepository funcionarioRepository;


    //GETTERS


    public List<Log> listarTodos(){
        return logRepository.findAll();
    }


    public Log buscarPorId(Integer id){
        return logRepository.findById(id).orElseThrow(() -> new RuntimeException("Log não encontrado"));
    }


    public List<Log> listarPorFuncionario(Integer funcionarioId) {
        return logRepository.findByFuncionarioId(funcionarioId);
    }


    //POST


    public Log salvarLog(Log log, Integer funcionarioId) {
        Funcionario funcionario = funcionarioRepository.findById(funcionarioId)
                .orElseThrow(() -> new RuntimeException("Funcionário não encontrado"));

        log.setFuncionario(funcionario);
        log.setDataHora(LocalDateTime.now()); // ajuste o nome conforme seu model
        return logRepository.save(log);
    }

}
