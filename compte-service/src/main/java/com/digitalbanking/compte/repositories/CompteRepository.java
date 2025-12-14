package com.digitalbanking.compte.repositories;

import com.digitalbanking.compte.entities.Compte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import java.util.List;

@RepositoryRestResource
public interface CompteRepository extends JpaRepository<Compte, Long> {
    List<Compte> findByUserId(Long userId);
}
