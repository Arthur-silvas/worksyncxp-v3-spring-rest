package com.project.worksyncxp.controller;

import com.project.worksyncxp.model.Cargo;
import com.project.worksyncxp.service.CargoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/cargo")
@RestController
public class CargoController {

    @Autowired
    private CargoService cargoService;


    //GETTERS


    /**
     * [GET] [http://localhost:8080/api/cargo]
     *
     * @return retorna todos registro
     */
    @GetMapping
    public List<Cargo> listarCargos() {
        return cargoService.listaTodos();
    }


    /**
     * [GET] [http://localhost:8080/api/funcionario/1...]
     *
     * @return retornar um registro defindo pelo id
     */
    @GetMapping("/{id}")
    public ResponseEntity<Cargo> buscarPorId(@PathVariable Integer id) {
        Cargo cargo = cargoService.buscarPorID(id);
        return ResponseEntity.ok(cargo);
    }


    /**
     * GET http://localhost:8080/api/cargo/pesquisar?termo=gerente
     * Buscar por cargo
     */
    @GetMapping("/pesquisar")
    public ResponseEntity<List<Cargo>> pesquisar(@RequestParam String termo) {
        List<Cargo> cargo = cargoService.buscarPorNOME(termo);
        return ResponseEntity.ok(cargo);
    }
}
