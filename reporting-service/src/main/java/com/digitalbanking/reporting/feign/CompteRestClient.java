package com.digitalbanking.reporting.feign;

import com.digitalbanking.reporting.model.Compte;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "compte-service", url = "http://localhost:8081")
public interface CompteRestClient {
    @GetMapping("/comptes/{id}")
    Compte getCompteById(@PathVariable(name = "id") Long id);
}
