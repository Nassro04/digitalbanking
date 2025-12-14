package com.digitalbanking.reporting.web;

import com.digitalbanking.reporting.feign.CompteRestClient;
import com.digitalbanking.reporting.feign.TransactionRestClient;
import com.digitalbanking.reporting.model.Compte;
import com.digitalbanking.reporting.model.Transaction;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@AllArgsConstructor
public class ReportingController {

    private CompteRestClient compteRestClient;
    private TransactionRestClient transactionRestClient;

    @GetMapping("/reports/comptes/{id}")
    public Map<String, Object> getCompteReport(@PathVariable Long id) {
        Compte compte = compteRestClient.getCompteById(id);
        List<Transaction> accountTransactions = transactionRestClient.getTransactionsByCompteId(id);

        Map<String, Object> report = new HashMap<>();
        report.put("compteId", compte.getId());
        report.put("compte", compte);
        report.put("solde", compte.getSolde());
        report.put("transactions", accountTransactions);

        return report;
    }
}
