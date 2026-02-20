package com.project.worksyncxp.repository;

import com.project.worksyncxp.model.Relatorio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RelatorioRepository extends JpaRepository <Relatorio, Integer > {


    List<Relatorio> findByFuncionarioId(Integer funcionarioId);

}
