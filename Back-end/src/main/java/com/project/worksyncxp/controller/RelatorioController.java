package com.project.worksyncxp.controller;

import com.project.worksyncxp.model.Relatorio;
import com.project.worksyncxp.service.RelatorioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("api/relatorio")
@RestController
public class RelatorioController {


    @Autowired
    private RelatorioService relatorioService;


    //GETTERS


    /**
     * [GET] [http://localhost:8080/api/relatorio]
     *
     * @return retorna todos registro
     */
    @GetMapping
    public ResponseEntity<List<Relatorio>> listarTodos() {
        return ResponseEntity.ok(relatorioService.listarTodos());
    }


    /**
     * [GET] [http://localhost:8080/api/relatorio/1...]
     *
     * @return retornar um registro defindo pelo id
     */
    @GetMapping("/{id}")
    public ResponseEntity<Relatorio> buscarPorID(@PathVariable Integer id) {
        return ResponseEntity.ok(relatorioService.buscarPorId(id));
    }


    /**
     * [GET] [GET http://localhost:8080/api/relatorio/funcionario/1...]
     *
     * @return retorna uma lista com todos os relatórios do funcionário de ID 1
     */
    @GetMapping("/funcionario/{funcionarioId}")
    public ResponseEntity<List<Relatorio>> listarPorFuncionario(@PathVariable Integer funcionarioId) {
        return ResponseEntity.ok(relatorioService.listarPorFuncionario(funcionarioId));
    }


    //POST


    @PostMapping
    public ResponseEntity<Relatorio> criar(
            @RequestBody Relatorio relatorio,
            @RequestParam Integer funcionarioId) {
        Relatorio newRelatorio = relatorioService.salvarRelatorio(relatorio, funcionarioId);
        return ResponseEntity.status(HttpStatus.CREATED).body(newRelatorio);
    }


}
