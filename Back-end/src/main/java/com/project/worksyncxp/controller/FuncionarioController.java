package com.project.worksyncxp.controller;

import com.project.worksyncxp.model.Funcionario;
import com.project.worksyncxp.service.FuncionarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/funcionario")
@RestController
public class FuncionarioController {


    @Autowired
    private FuncionarioService funcionarioService;


    //GETTERS


    /**
     * [GET] [http://localhost:8080/api/funcionario]
     *
     * @return retorna todos registro
     */
    @GetMapping
    public ResponseEntity<List<Funcionario>> listarTodos() {
        return ResponseEntity.ok(funcionarioService.listarTodos());
    }


    /**
     * [GET] [http://localhost:8080/api/funcionario/1...]
     *
     * @return retornar um registro defindo pelo id
     */
    @GetMapping("/{id}")
    public ResponseEntity<Funcionario> buscarPorID(@PathVariable Integer id) {
        return ResponseEntity.ok(funcionarioService.buscarPorID(id));
    }


    /**
     * GET http://localhost:8080/api/funcionario/pesquisar?termo=Silva
     *
     * @return Buscar por nome/email
     */
    @GetMapping("/pesquisar")
    public ResponseEntity<List<Funcionario>> pesquisar(@RequestParam String termo) {
        List<Funcionario> funcionarios = funcionarioService.buscarPorNomeOuEmail(termo);
        return ResponseEntity.ok(funcionarios);
    }


    //POST


    @PostMapping
    public ResponseEntity<?> salvar(
            @RequestBody Funcionario funcionario,
            @RequestParam Integer cargoId) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(funcionarioService.salvarFuncionario(funcionario, cargoId));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }


    //SALVE DE CADASTRO PÚBLICO


    @PostMapping("/cadastro-publico")
    public ResponseEntity<?> cadastrarPublico(@RequestBody Funcionario funcionario) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(funcionarioService.cadastrarPublico(funcionario));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }


    //PUT


    @PutMapping("/{id}")
    public ResponseEntity<Funcionario> atualizar(@PathVariable Integer id,
                                                 @RequestBody Funcionario funcionario,
                                                 @RequestParam Integer cargoId) {
        Funcionario updateFuncionario = funcionarioService.atualizarFuncionario(id, funcionario, cargoId);
        return ResponseEntity.ok(updateFuncionario);
    }


    //DELETE


    @DeleteMapping("/{id}")
    public ResponseEntity<Funcionario> deletar(@PathVariable Integer id) {
        funcionarioService.deletarFuncionario(id);
        return ResponseEntity.noContent().build();
    }


}
