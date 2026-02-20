package com.project.worksyncxp.controller;

import com.project.worksyncxp.dto.PontoVirtualResponseDTO;
import com.project.worksyncxp.model.PontoVirtual;
import com.project.worksyncxp.service.PontoVirtulService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/ponto")
@RestController
@CrossOrigin(origins = "*")
public class PontoVirtualController {

    @Autowired
    private PontoVirtulService pontoVirtulService;


    //GETTERS


    /**
     * [GET] [http://localhost:8080/api/ponto]
     *
     * @return retorna todos registro
     */
    @GetMapping
    public ResponseEntity<List<PontoVirtual>> listarTodos() {
        return ResponseEntity.ok(pontoVirtulService.listarTodos());
    }


    /**
     * [GET] [http://localhost:8080/api/ponto/1...]
     *
     * @return retornar um registro defindo pelo Id
     */
    @GetMapping("/{id}")
    public ResponseEntity<PontoVirtual> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(pontoVirtulService.buscarPorId(id));
    }


    /**
     * [GET] [GET http://localhost:8080/api/ponto/funcionario/1...]
     *
     * @return retorna uma lista com todos os registro de data e hora do funcionário de ID 1
     */
    @GetMapping("/funcionario/{funcionarioId}")
    public ResponseEntity<List<PontoVirtual>> listarPorFuncionario(@PathVariable Integer funcionarioId) {
        return ResponseEntity.ok(pontoVirtulService.listarPorFuncionario(funcionarioId));
    }


    //POST


    @PostMapping
    public ResponseEntity<PontoVirtualResponseDTO> salvar(@RequestBody PontoVirtual pontoVirtual,
                                                          @RequestParam Integer funcionarioId) {
        PontoVirtual salvo = pontoVirtulService.salvarPontoVirtual(pontoVirtual, funcionarioId);

        String tempoCorrido = pontoVirtulService.calcularTempoCorrido(
                salvo.getHoraEntrada(), salvo.getHoraSaida());

        String horasExtra = pontoVirtulService.calcularHorasExtra(
                salvo.getHoraEntrada(), salvo.getHoraSaida());

        PontoVirtualResponseDTO response = new PontoVirtualResponseDTO(
                salvo.getId(),
                salvo.getDataRegistro().toString(),
                salvo.getHoraEntrada().toString(),
                salvo.getHoraSaida().toString(),
                tempoCorrido,
                horasExtra
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
