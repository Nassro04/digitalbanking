package com.digitalbanking.reporting.model;

import lombok.Data;
import java.util.Date;

@Data
public class Transaction {
    private Long id;
    private double montant;
    private Date date;
    private String type;
    private Long compteId;
    private Long compteDestId;
}
