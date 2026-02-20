package com.project.worksyncxp.service;

import com.project.worksyncxp.model.Cargo;
import com.project.worksyncxp.repository.CargoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CargoService {

    @Autowired
    private CargoRepository cargoRepository;


    //GETTERS


    public List<Cargo> listaTodos() {
        return cargoRepository.findAll();

    }


    public Cargo buscarPorID(Integer id) {
        return cargoRepository.findById(id).orElseThrow(() -> new RuntimeException("Cargo não encontrado"));
    }


    //Busca que CONTÉM o texto (case insensitive)
    public List<Cargo> buscarPorNOME(String cargo){
        return cargoRepository.findByCargoContainingIgnoreCase(cargo);
    }


    //POST


    public Cargo criar(Cargo cargo) {
        return cargoRepository.save(cargo);
    }


    //DELETE


    public void deletar(Integer id) {
        cargoRepository.deleteById(id);
    }


}
