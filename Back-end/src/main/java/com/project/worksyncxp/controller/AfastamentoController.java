package com.project.worksyncxp.controller;


import com.project.worksyncxp.model.Afastamento;
import com.project.worksyncxp.service.AfastamentoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/afastamento")
@RestController
@CrossOrigin(origins = "*")
public class AfastamentoController {

    @Autowired
    private AfastamentoService afastamentoService;


    //GETTERS


    /**
     * [GET] [http://localhost:8080/api/afastamento]
     *
     * @return retorna todos registros
     */
    @GetMapping
    public ResponseEntity<List<Afastamento>> listarTodos() {
        return ResponseEntity.ok(afastamentoService.listarTodos());
    }


    /**
     * [GET] [http://localhost:8080/api/afastamento/1...]
     *
     * @return retornar um registro defindo pelo Id
     */
    @GetMapping("/{id}")
    public ResponseEntity<Afastamento> buscarPorID(@PathVariable Integer id) {
        Afastamento afastamento = afastamentoService.BuscaPorId(id);
        return ResponseEntity.ok(afastamento);
    }


    /**
     * [GET] [GET http://localhost:8080/api/afatamento/funcionario/1...]
     *
     * @return retorna uma lista com todos os afastamentos do funcionário de ID 1
     */
    @GetMapping("/funcionario/{funcionarioId}")
    public ResponseEntity<List<Afastamento>> listarPorFuncionario(@PathVariable Integer funcionarioId) {
        return ResponseEntity.ok(afastamentoService.listarPorFuncionario(funcionarioId));
    }


    //POST


    @PostMapping
    public ResponseEntity<Afastamento> salvarAfastamento(@RequestBody Afastamento afastamento, @RequestParam Integer funcionarioId) {
        Afastamento f = afastamentoService.salvarAfastamento(afastamento, funcionarioId);
        return ResponseEntity.status(HttpStatus.CREATED).body(f);
    }


    //PUT


    @PutMapping("/{id}/aprovar")
    public ResponseEntity<Afastamento> aprovar(@PathVariable Integer id) {
        return ResponseEntity.ok(afastamentoService.aprovar(id));
    }


}

