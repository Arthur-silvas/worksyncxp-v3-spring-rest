package com.project.worksyncxp.repository;

import com.project.worksyncxp.model.PontoVirtual;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PontoVirtualRepository extends JpaRepository <PontoVirtual, Integer> {


    List<PontoVirtual> findByFuncionarioId(Integer funcionarioId);

}
