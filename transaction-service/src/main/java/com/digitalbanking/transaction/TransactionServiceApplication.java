package com.digitalbanking.transaction;

import com.digitalbanking.transaction.entities.Transaction;
import com.digitalbanking.transaction.enums.TypeTransaction;
import com.digitalbanking.transaction.feign.CompteRestClient;
import com.digitalbanking.transaction.repositories.TransactionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.util.Date;

@SpringBootApplication
@EnableFeignClients
public class TransactionServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(TransactionServiceApplication.class, args);
    }

    @Bean
    public org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer repositoryRestConfigurer() {
        return new org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer() {
            @Override
            public void configureRepositoryRestConfiguration(
                    org.springframework.data.rest.core.config.RepositoryRestConfiguration config,
                    org.springframework.web.servlet.config.annotation.CorsRegistry cors) {
                config.exposeIdsFor(Transaction.class);
            }
        };
    }

    // CommandLineRunner removed to avoid fake data generation
}
