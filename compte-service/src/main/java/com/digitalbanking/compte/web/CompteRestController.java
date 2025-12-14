package com.digitalbanking.compte.web;

import com.digitalbanking.compte.entities.Compte;
import com.digitalbanking.compte.repositories.CompteRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/comptes")
@AllArgsConstructor
public class CompteRestController {
    private CompteRepository compteRepository;

    @PutMapping("/{id}/debit")
    public Compte debit(@PathVariable Long id, @RequestBody Double amount) {
        Compte compte = compteRepository.findById(id).orElseThrow(() -> new RuntimeException("Compte not found"));
        if (compte.getSolde() < amount) {
            throw new RuntimeException("Insufficient balance");
        }
        compte.setSolde(compte.getSolde() - amount);
        return compteRepository.save(compte);
    }

    @PutMapping("/{id}/credit")
    public Compte credit(@PathVariable Long id, @RequestBody Double amount) {
        Compte compte = compteRepository.findById(id).orElseThrow(() -> new RuntimeException("Compte not found"));
        compte.setSolde(compte.getSolde() + amount);
        return compteRepository.save(compte);
    }
}
