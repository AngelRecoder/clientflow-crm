package com.angel.clientflow.repository;

import com.angel.clientflow.model.Cliente;
import com.angel.clientflow.model.EstadoCliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    List<Cliente> findByEstado(EstadoCliente estado);

    List<Cliente> findByNombreContainingIgnoreCase(String nombre);

    List<Cliente> findByEmpresaContainingIgnoreCase(String empresa);

    boolean existsByEmail(String email);
}