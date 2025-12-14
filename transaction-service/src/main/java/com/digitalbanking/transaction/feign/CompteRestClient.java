package com.digitalbanking.transaction.feign;

import com.digitalbanking.transaction.model.Compte;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "compte-service", url = "http://localhost:8081")
public interface CompteRestClient {
    @GetMapping("/comptes/{id}")
    Compte getCompteById(@PathVariable(name = "id") Long id);

    @PutMapping("/comptes/{id}/debit")
    void debit(@PathVariable(name = "id") Long id, @RequestBody Double amount);

    @PutMapping("/comptes/{id}/credit")
    void credit(@PathVariable(name = "id") Long id, @RequestBody Double amount);
}
