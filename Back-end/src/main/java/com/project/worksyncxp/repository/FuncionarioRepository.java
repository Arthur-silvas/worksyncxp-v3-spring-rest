package com.project.worksyncxp.repository;

import com.project.worksyncxp.model.Funcionario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FuncionarioRepository extends JpaRepository<Funcionario, Integer> {


    //Busca em múltiplos campos (nome OU email)
    @Query("SELECT f FROM Funcionario f WHERE LOWER(f.nome) LIKE LOWER(CONCAT('%', :termo, '%')) " +
            "OR LOWER(f.email) LIKE LOWER(CONCAT('%', :termo, '%'))")
    List<Funcionario> buscarPorNomeOuEmail(@Param("termo") String termo);


    //USER LOGIN
    Optional<Funcionario> findByEmail(String email);

    boolean existsByCpf(String cpf);

}
