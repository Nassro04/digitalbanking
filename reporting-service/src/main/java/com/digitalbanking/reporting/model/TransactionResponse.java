package com.digitalbanking.reporting.model;

import lombok.Data;
import java.util.List;

@Data
public class TransactionResponse {
    private Embedded _embedded;

    @Data
    public static class Embedded {
        private List<Transaction> transactions;
    }
}
