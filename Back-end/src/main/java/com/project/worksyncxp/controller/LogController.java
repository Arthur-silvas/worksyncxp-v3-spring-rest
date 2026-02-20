package com.project.worksyncxp.controller;

import com.project.worksyncxp.model.Log;
import com.project.worksyncxp.service.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/log")
@RestController

public class LogController {

    @Autowired
    public LogService logService;


    // GETTERS


    /**
     * [GET] [http://localhost:8080/api/log]
     *
     * @return retorna todos registros
     */
    @GetMapping
    public ResponseEntity<List<Log>> listarTodos() {
        return ResponseEntity.ok(logService.listarTodos());
    }


    /**
     * [GET] [http://localhost:8080/api/log/1...]
     *
     * @return retornar um registro defindo pelo Id
     */
    @GetMapping("/{id}")
    public ResponseEntity<Log> bucarPorID(@PathVariable Integer id) {
        return ResponseEntity.ok(logService.buscarPorId(id));
    }


    /**
     * [GET] [GET http://localhost:8080/api/log/funcionario/1...]
     *
     * @return retorna uma lista com todos os logs do funcionário de ID 1
     */
    @GetMapping("/funcionario/{funcionarioId}")
    public ResponseEntity<List<Log>> listarPorFuncionario(@PathVariable Integer funcionarioId) {
        return ResponseEntity.ok(logService.listarPorFuncionario(funcionarioId));
    }


    //POST


    @PostMapping
    public ResponseEntity<Log> criar(@RequestBody Log log, @RequestParam Integer funcionarioId) {
        Log newLog = logService.salvarLog(log, funcionarioId);
        return ResponseEntity.status(HttpStatus.CREATED).body(newLog);
    }


}
