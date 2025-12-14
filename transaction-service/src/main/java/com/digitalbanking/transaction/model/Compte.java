package com.digitalbanking.transaction.model;

import lombok.Data;
import java.util.Date;

@Data
public class Compte {
    private Long id;
    private double solde;
    private Date dateCreation;
    private String type;
    private String etat;
}
