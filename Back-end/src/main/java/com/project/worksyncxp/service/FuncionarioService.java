package com.project.worksyncxp.service;

import com.project.worksyncxp.dto.LoginResponseDTO;
import com.project.worksyncxp.model.Cargo;
import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.repository.CargoRepository;
import com.project.worksyncxp.repository.FuncionarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FuncionarioService {


    @Autowired
    private FuncionarioRepository funcionarioRepository;

    @Autowired
    private CargoRepository cargoRepository;


    //GETTERS


    public List<Funcionario> listarTodos(){
        return funcionarioRepository.findAll();
    }


    public Funcionario buscarPorID(Integer id){
        return funcionarioRepository.findById(id).orElseThrow(() -> new RuntimeException("Funcionario não encontrado"));
    }


    public List<Funcionario> buscarPorNomeOuEmail(String termo) {
        return funcionarioRepository.buscarPorNomeOuEmail(termo);
    }


    //POST


    public Funcionario salvarFuncionario(Funcionario funcionario, Integer cargoId) {
        // verifica se já existe um funcionário com esse CPF
        if (funcionarioRepository.existsByCpf(funcionario.getCpf())) {
            throw new RuntimeException("CPF já cadastrado");
        }

        Cargo cargo = cargoRepository.findById(cargoId)
                .orElseThrow(() -> new RuntimeException("Cargo não encontrado"));
        funcionario.setCargo(cargo);
        return funcionarioRepository.save(funcionario);
    }


    //PUT


    public Funcionario atualizarFuncionario(Integer id, Funcionario dados, Integer cargoId) {
        Funcionario existente = buscarPorID(id);
        existente.setNome(dados.getNome());
        existente.setRg(dados.getRg());
        existente.setCpf(dados.getCpf());
        existente.setTelefone(dados.getTelefone());
        existente.setEmail(dados.getEmail());
        existente.setEndereco(dados.getEndereco());
        existente.setDataNasc(dados.getDataNasc());
        existente.setRegistroExame(dados.getRegistroExame());

        if (cargoId != null) {
            Cargo cargo = cargoRepository.findById(cargoId)
                    .orElseThrow(() -> new RuntimeException("Cargo não encontrado"));
            existente.setCargo(cargo);
        }

        return funcionarioRepository.save(existente);
    }


    //DELETE


    public void deletarFuncionario(Integer id) {
        funcionarioRepository.deleteById(id);
    }



    //==========
    //  LOGIN  |
    //==========


    public LoginResponseDTO login(String email, String cpf) {

        Funcionario funcionario = funcionarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Funcionário não encontrado"));

        // remove a máscara do CPF antes de comparar
        String cpfLimpo           = cpf.replaceAll("[^\\d]", "");
        String cpfCadastradoLimpo = funcionario.getCpf().replaceAll("[^\\d]", "");

        if (!cpfLimpo.equals(cpfCadastradoLimpo)) {
            throw new RuntimeException("CPF incorreto");
        }

        // monta a resposta com só o que o front precisa
        return new LoginResponseDTO(
                funcionario.getId(),
                funcionario.getCargo().getCargo()
        );
    }


    @Value("${app.cargo.provisorio.id}")
    private Integer cargoProvisiorioId;

    public Funcionario cadastrarPublico(Funcionario funcionario) {
        if (funcionarioRepository.existsByCpf(funcionario.getCpf())) {
            throw new RuntimeException("CPF já cadastrado");
        }

        Cargo cargo = cargoRepository.findById(cargoProvisiorioId)
                .orElseThrow(() -> new RuntimeException("Cargo provisório não encontrado"));

        funcionario.setCargo(cargo);
        return funcionarioRepository.save(funcionario);
    }


}
