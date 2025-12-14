package com.digitalbanking.compte;

import com.digitalbanking.compte.entities.Compte;
import com.digitalbanking.compte.enums.EtatCompte;
import com.digitalbanking.compte.enums.TypeCompte;
import com.digitalbanking.compte.repositories.CompteRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.Date;

@SpringBootApplication
public class CompteServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CompteServiceApplication.class, args);
    }

    // CommandLineRunner removed to avoid fake data generation
}
