package com.digitalbanking.reporting.feign;

import com.digitalbanking.reporting.model.Transaction;
import com.digitalbanking.reporting.model.TransactionResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "transaction-service", url = "http://localhost:8082")
public interface TransactionRestClient {
    @GetMapping("/transactions")
    TransactionResponse getAllTransactions();

    @GetMapping("/transactions/{id}")
    Transaction getTransactionById(@PathVariable(name = "id") Long id);

    @GetMapping("/process-transaction/by-account/{compteId}")
    List<Transaction> getTransactionsByCompteId(@PathVariable(name = "compteId") Long compteId);
}
