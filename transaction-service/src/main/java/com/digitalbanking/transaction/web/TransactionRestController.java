package com.digitalbanking.transaction.web;

import com.digitalbanking.transaction.entities.Transaction;
import com.digitalbanking.transaction.enums.TypeTransaction;
import com.digitalbanking.transaction.feign.CompteRestClient;
import com.digitalbanking.transaction.repositories.TransactionRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Date;

@RestController
@RequestMapping("/process-transaction")
@AllArgsConstructor
@CrossOrigin("*")
public class TransactionRestController {
    private TransactionRepository transactionRepository;
    private CompteRestClient compteRestClient;

    @org.springframework.web.bind.annotation.GetMapping("/ping")
    public String ping() {
        return "pong";
    }

    @PostMapping
    public Transaction saveTransaction(@RequestBody Transaction transaction) {
        System.out.println("Received transaction request: " + transaction);
        transaction.setDate(new Date());
        Transaction savedTransaction = transactionRepository.save(transaction);

        if (transaction.getType() == TypeTransaction.DEBIT) {
            compteRestClient.debit(transaction.getCompteId(), transaction.getMontant());
        } else if (transaction.getType() == TypeTransaction.CREDIT) {
            compteRestClient.credit(transaction.getCompteId(), transaction.getMontant());
        } else if (transaction.getType() == TypeTransaction.VIREMENT) {
            compteRestClient.debit(transaction.getCompteId(), transaction.getMontant());
            compteRestClient.credit(transaction.getCompteDestId(), transaction.getMontant());
        }

        return savedTransaction;
    }

    @org.springframework.web.bind.annotation.GetMapping("/by-account/{compteId}")
    public java.util.List<Transaction> getTransactionsByCompteId(
            @org.springframework.web.bind.annotation.PathVariable Long compteId) {
        return transactionRepository.findByCompteId(compteId);
    }
}
