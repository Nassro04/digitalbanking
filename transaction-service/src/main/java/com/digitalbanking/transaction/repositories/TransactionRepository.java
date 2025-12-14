package com.digitalbanking.transaction.repositories;

import com.digitalbanking.transaction.entities.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByCompteId(Long compteId);
}
