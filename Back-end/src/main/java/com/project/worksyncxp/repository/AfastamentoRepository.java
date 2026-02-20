package com.project.worksyncxp.repository;

import com.project.worksyncxp.model.Afastamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AfastamentoRepository extends JpaRepository<Afastamento, Integer> {


    List<Afastamento> findByFuncionarioId(Integer funcionarioId);

}
