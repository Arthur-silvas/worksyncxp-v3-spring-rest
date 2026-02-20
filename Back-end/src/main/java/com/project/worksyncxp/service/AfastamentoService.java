package com.project.worksyncxp.service;

import com.project.worksyncxp.model.Afastamento;
import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.repository.AfastamentoRepository;
import com.project.worksyncxp.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AfastamentoService {

    @Autowired
    private AfastamentoRepository afastamentoRepository;
    @Autowired
    private FuncionarioRepository funcionarioRepository;


    //GETTERS


    public List<Afastamento> listarTodos(){
        return afastamentoRepository.findAll();
    }


    public List<Afastamento> listarPorFuncionario(Integer funcionarioId) {
        return afastamentoRepository.findByFuncionarioId(funcionarioId);
    }


    public Afastamento BuscaPorId(Integer id){
        return afastamentoRepository.findById(id).orElseThrow(() -> new RuntimeException("Afatamento não encontrado"));
    }


    //POST


    public Afastamento salvarAfastamento(Afastamento afastamento, Integer funcionarioId) {
        Funcionario funcionario = funcionarioRepository.findById(funcionarioId)
                .orElseThrow(() -> new RuntimeException("Funcionário não encontrado"));
        afastamento.setFuncionario(funcionario);
        afastamento.setAprovacao(false);
        return afastamentoRepository.save(afastamento);
    }


    public Afastamento aprovar(Integer id) {
        Afastamento afastamento = BuscaPorId(id);
        afastamento.setAprovacao(true);
        return afastamentoRepository.save(afastamento);
    }


}
