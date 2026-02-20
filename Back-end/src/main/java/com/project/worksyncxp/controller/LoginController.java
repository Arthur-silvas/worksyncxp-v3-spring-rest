package com.project.worksyncxp.controller;

import com.project.worksyncxp.dto.LoginRequestDTO;
import com.project.worksyncxp.dto.LoginResponseDTO;
import com.project.worksyncxp.service.FuncionarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://127.0.0.1:5500")
@RestController
@RequestMapping("/api/login")
public class LoginController {

    @Autowired
    private FuncionarioService funcionarioService;


    //GETTER


    @PostMapping
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO loginRequest) {
        try {
            LoginResponseDTO response = funcionarioService.login(
                    loginRequest.getEmail(),
                    loginRequest.getCpf()
            );
            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {
            // devolve 401 com mensagem — o JS trata isso no .catch()
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }


}